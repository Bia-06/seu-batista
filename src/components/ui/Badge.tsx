import { tags } from '@/data/menu';
import { ProductTag } from '@/types/menu';

interface BadgeProps {
  tagId: ProductTag;
  size?: 'sm' | 'md';
}

export function Badge({ tagId, size = 'sm' }: BadgeProps) {
  const tag = tags.find((t) => t.id === tagId);

  if (!tag) return null;

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full ${sizeStyles[size]}`}
      style={{ backgroundColor: `${tag.color}20`, color: tag.color }}
    >
      {tag.icon && <span className="mr-1">{tag.icon}</span>}
      {tag.label}
    </span>
  );
}

interface BadgeGroupProps {
  tags: ProductTag[];
  size?: 'sm' | 'md';
  maxVisible?: number;
}

export function BadgeGroup({ tags: tagIds, size = 'sm', maxVisible = 3 }: BadgeGroupProps) {
  const visibleTags = tagIds.slice(0, maxVisible);
  const remainingCount = tagIds.length - maxVisible;

  return (
    <div className="flex flex-wrap gap-1">
      {visibleTags.map((tagId) => (
        <Badge key={tagId} tagId={tagId} size={size} />
      ))}
      {remainingCount > 0 && (
        <span className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-full">
          +{remainingCount}
        </span>
      )}
    </div>
  );
}
