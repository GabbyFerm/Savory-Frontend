interface LoadingSpinnerProps {
  message: string;
}

/** A centered spinner with a message, for when a page or a part of it is loading */
export default function LoadingSpinner({ message }: LoadingSpinnerProps) {
  return (
    <div role="status" className="container mx-auto px-4 py-20 text-center">
      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-darkTeal mx-auto mb-4"></div>
      <p className="text-darkTeal">{message}</p>
    </div>
  );
}
