'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Product, ModifierGroup, AddOn } from '@/types/menu';
import { addOns as allAddOns } from '@/data/menu';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { BadgeGroup } from '@/components/ui/Badge';
import { siteConfig } from '@/config/site.config';
import { generateOrderId, buildWhatsAppMessage } from '@/lib/order-utils';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedModifiers, setSelectedModifiers] = useState<
    Record<string, string[]>
  >({});
  const [selectedAddOns, setSelectedAddOns] = useState<Record<string, number>>(
    {}
  );
  const [observation, setObservation] = useState('');

  // Reset state when product changes
  useMemo(() => {
    if (product) {
      setQuantity(1);
      setObservation('');
      setSelectedAddOns({});

      // Set default modifiers
      const defaultModifiers: Record<string, string[]> = {};
      product.modifierGroups.forEach((group) => {
        const defaultOption = group.options.find((opt) => opt.default);
        if (defaultOption) {
          defaultModifiers[group.id] = [defaultOption.id];
        } else if (group.required && group.options.length > 0) {
          defaultModifiers[group.id] = [group.options[0].id];
        }
      });
      setSelectedModifiers(defaultModifiers);
    }
  }, [product]);

  if (!product) return null;

  // Get available add-ons for this product
  const availableAddOns = product.availableAddOns
    .map((id) => allAddOns.find((a) => a.id === id))
    .filter((a): a is AddOn => a !== undefined && a.available);

  // Calculate total price
  const calculateTotalPrice = () => {
    let price = product.price;

    // Add modifier adjustments
    product.modifierGroups.forEach((group) => {
      const selected = selectedModifiers[group.id] || [];
      selected.forEach((optionId) => {
        const option = group.options.find((o) => o.id === optionId);
        if (option) {
          price += option.priceAdjustment;
        }
      });
    });

    // Add add-ons
    Object.entries(selectedAddOns).forEach(([addOnId, qty]) => {
      const addOn = allAddOns.find((a) => a.id === addOnId);
      if (addOn && qty > 0) {
        price += addOn.price * qty;
      }
    });

    return price * quantity;
  };

  const handleModifierChange = (
    group: ModifierGroup,
    optionId: string,
    isChecked: boolean
  ) => {
    setSelectedModifiers((prev) => {
      const current = prev[group.id] || [];

      if (group.maxSelect === 1) {
        // Radio behavior
        return { ...prev, [group.id]: [optionId] };
      }

      // Checkbox behavior
      if (isChecked) {
        if (current.length < group.maxSelect) {
          return { ...prev, [group.id]: [...current, optionId] };
        }
        return prev;
      } else {
        const newSelection = current.filter((id) => id !== optionId);
        if (newSelection.length >= group.minSelect) {
          return { ...prev, [group.id]: newSelection };
        }
        return prev;
      }
    });
  };

  const handleAddOnChange = (addOnId: string, delta: number) => {
    const addOn = allAddOns.find((a) => a.id === addOnId);
    if (!addOn) return;

    setSelectedAddOns((prev) => {
      const current = prev[addOnId] || 0;
      const newQty = Math.max(0, Math.min(addOn.maxQuantity, current + delta));
      if (newQty === 0) {
        const { [addOnId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [addOnId]: newQty };
    });
  };

  const handleOrder = () => {
    const orderId = generateOrderId();
    const totalPrice = calculateTotalPrice();

    // Build selected items description
    const modifiersDesc = product.modifierGroups
      .map((group) => {
        const selected = selectedModifiers[group.id] || [];
        const optionNames = selected
          .map((id) => group.options.find((o) => o.id === id)?.name)
          .filter(Boolean);
        return optionNames.length > 0
          ? `${group.name}: ${optionNames.join(', ')}`
          : null;
      })
      .filter(Boolean);

    const addOnsDesc = Object.entries(selectedAddOns)
      .map(([id, qty]) => {
        const addOn = allAddOns.find((a) => a.id === id);
        return addOn ? `${addOn.name} (x${qty})` : null;
      })
      .filter(Boolean);

    const message = buildWhatsAppMessage({
      orderId,
      productName: product.name,
      quantity,
      modifiers: modifiersDesc as string[],
      addOns: addOnsDesc as string[],
      observation,
      totalPrice,
    });

    // Open WhatsApp
    window.open(
      `${siteConfig.whatsappLink}?text=${encodeURIComponent(message)}`,
      '_blank'
    );

    onClose();
  };

  // Check if all required modifiers are selected
  const isValid = product.modifierGroups.every((group) => {
    if (!group.required) return true;
    const selected = selectedModifiers[group.id] || [];
    return selected.length >= group.minSelect;
  });

  const totalPrice = calculateTotalPrice();

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <div className="flex flex-col">
        {/* Product Image */}
        <div className="relative w-full h-48 sm:h-64 bg-gray-100">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
              priority
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg
                className="w-20 h-20 text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Tags */}
          {product.tags.length > 0 && (
            <div className="mb-3">
              <BadgeGroup tags={product.tags} size="md" />
            </div>
          )}

          {/* Name and Price */}
          <div className="flex justify-between items-start gap-4 mb-2">
            <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
            <div className="text-right flex-shrink-0">
              {product.originalPrice && (
                <p className="text-sm text-gray-400 line-through">
                  R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                </p>
              )}
              <p className="text-xl font-bold text-red-600">
                R$ {product.price.toFixed(2).replace('.', ',')}
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-6">
            {product.fullDescription || product.description}
          </p>

          {/* Preparation time and servings */}
          <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-500">
            {product.preparationTime && (
              <span className="flex items-center gap-1">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                ~{product.preparationTime} min
              </span>
            )}
            {product.servings && (
              <span className="flex items-center gap-1">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {product.servings}
              </span>
            )}
          </div>

          {/* Modifier Groups */}
          {product.modifierGroups.length > 0 && (
            <div className="space-y-6 mb-6">
              {product.modifierGroups.map((group) => (
                <div key={group.id}>
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-semibold text-gray-900">
                      {group.name}
                      {group.required && (
                        <span className="text-red-500 ml-1">*</span>
                      )}
                    </h3>
                    <span className="text-sm text-gray-500">
                      {group.maxSelect === 1
                        ? 'Escolha 1'
                        : `Escolha até ${group.maxSelect}`}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {group.options
                      .filter((opt) => opt.available)
                      .map((option) => {
                        const isSelected = (
                          selectedModifiers[group.id] || []
                        ).includes(option.id);

                        return (
                          <label
                            key={option.id}
                            className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                              isSelected
                                ? 'border-red-500 bg-red-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <input
                                type={
                                  group.maxSelect === 1 ? 'radio' : 'checkbox'
                                }
                                name={group.id}
                                checked={isSelected}
                                onChange={(e) =>
                                  handleModifierChange(
                                    group,
                                    option.id,
                                    e.target.checked
                                  )
                                }
                                className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
                              />
                              <span className="text-gray-900">
                                {option.name}
                              </span>
                            </div>
                            {option.priceAdjustment !== 0 && (
                              <span
                                className={`text-sm font-medium ${
                                  option.priceAdjustment > 0
                                    ? 'text-green-600'
                                    : 'text-red-600'
                                }`}
                              >
                                {option.priceAdjustment > 0 ? '+' : ''}R${' '}
                                {option.priceAdjustment
                                  .toFixed(2)
                                  .replace('.', ',')}
                              </span>
                            )}
                          </label>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Add-ons */}
          {availableAddOns.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">
                Adicionais
                <span className="text-sm font-normal text-gray-500 ml-2">
                  (opcional)
                </span>
              </h3>
              <div className="space-y-2">
                {availableAddOns.map((addOn) => {
                  const qty = selectedAddOns[addOn.id] || 0;

                  return (
                    <div
                      key={addOn.id}
                      className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                        qty > 0
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-200'
                      }`}
                    >
                      <div>
                        <p className="text-gray-900">{addOn.name}</p>
                        <p className="text-sm text-green-600">
                          + R$ {addOn.price.toFixed(2).replace('.', ',')}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleAddOnChange(addOn.id, -1)}
                          disabled={qty === 0}
                          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M20 12H4"
                            />
                          </svg>
                        </button>
                        <span className="w-6 text-center font-medium">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleAddOnChange(addOn.id, 1)}
                          disabled={qty >= addOn.maxQuantity}
                          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 4v16m8-8H4"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Observation */}
          <div className="mb-6">
            <label className="block font-semibold text-gray-900 mb-2">
              Alguma observação?
            </label>
            <textarea
              value={observation}
              onChange={(e) => setObservation(e.target.value)}
              placeholder="Ex: Sem cebola, bem passado, etc."
              rows={2}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
              maxLength={200}
            />
            <p className="text-xs text-gray-500 mt-1 text-right">
              {observation.length}/200
            </p>
          </div>
        </div>

        {/* Footer - Fixed */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4">
          <div className="flex items-center gap-4">
            {/* Quantity */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                className="w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-50 hover:bg-gray-200 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 12H4"
                  />
                </svg>
              </button>
              <span className="w-8 text-center font-semibold text-lg">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              </button>
            </div>

            {/* Order Button */}
            <Button
              onClick={handleOrder}
              disabled={!isValid}
              fullWidth
              size="lg"
              className="flex-1"
            >
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Quero pedir • R$ {totalPrice.toFixed(2).replace('.', ',')}
              </span>
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
