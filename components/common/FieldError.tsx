function FieldError({ message }: { message?: string }) {
  if (!message) return <p className="mt-1 h-1 text-xs text-danger" />;
  return (
    <p className="mt-1 h-4 text-xs text-danger" role="alert">
      {message}
    </p>
  );
}
export default FieldError;
