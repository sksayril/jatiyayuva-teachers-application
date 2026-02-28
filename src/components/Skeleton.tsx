interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  animation?: 'pulse' | 'wave' | 'none';
}

export function Skeleton({
  className = '',
  variant = 'rectangular',
  width,
  height,
  animation = 'pulse',
}: SkeletonProps) {
  const baseClasses = 'bg-gray-200 rounded';
  const animationClasses = {
    pulse: 'animate-pulse',
    wave: 'animate-pulse',
    none: '',
  };

  const variantClasses = {
    text: 'h-4',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  const style: React.CSSProperties = {};
  if (width) style.width = typeof width === 'number' ? `${width}px` : width;
  if (height) style.height = typeof height === 'number' ? `${height}px` : height;

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${animationClasses[animation]} ${className}`}
      style={style}
    />
  );
}

// Pre-built skeleton components
export function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <Skeleton variant="text" width="60%" height={24} className="mb-4" />
      <Skeleton variant="text" width="40%" height={16} className="mb-4" />
      <Skeleton variant="rectangular" height={200} />
    </div>
  );
}

export function SkeletonStatCard() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <Skeleton variant="text" width="50%" height={16} />
        <Skeleton variant="circular" width={20} height={20} />
      </div>
      <Skeleton variant="text" width="30%" height={32} className="mb-2" />
      <Skeleton variant="text" width="40%" height={14} />
    </div>
  );
}

export function SkeletonTable() {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <Skeleton variant="text" width="30%" height={24} className="mb-2" />
        <Skeleton variant="text" width="20%" height={14} />
      </div>
      <div className="p-6 space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-4">
            <Skeleton variant="text" width="15%" height={16} />
            <Skeleton variant="text" width="15%" height={16} />
            <Skeleton variant="text" width="15%" height={16} />
            <Skeleton variant="text" width="15%" height={16} />
            <Skeleton variant="text" width="15%" height={16} />
            <Skeleton variant="text" width="15%" height={16} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkeletonList() {
  return (
    <div className="space-y-3">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="flex items-center gap-4">
            <Skeleton variant="circular" width={40} height={40} />
            <div className="flex-1 space-y-2">
              <Skeleton variant="text" width="60%" height={16} />
              <Skeleton variant="text" width="40%" height={14} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkeletonChart() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <Skeleton variant="text" width="40%" height={24} className="mb-4" />
      <Skeleton variant="rectangular" height={300} />
    </div>
  );
}

export function SkeletonHeader() {
  return (
    <div className="space-y-2">
      <Skeleton variant="text" width="40%" height={32} />
      <Skeleton variant="text" width="30%" height={16} />
    </div>
  );
}
