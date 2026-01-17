// Loading skeleton component

export default function LoadingSpinner() {
    return (
        <div className="flex items-center justify-center py-12">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-border-subtle rounded-full"></div>
                <div className="w-16 h-16 border-4 border-accent-primary border-t-transparent rounded-full absolute top-0 left-0 animate-spin"></div>
            </div>
        </div>
    );
}
