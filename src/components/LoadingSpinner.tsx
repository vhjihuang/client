import { Card, CardContent } from './ui/card'

const LoadingSpinner: React.FC = () => {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center py-8">
        <div className="relative">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
        </div>
        <div className="mt-4 space-y-1 text-center">
          <p className="text-base font-medium">Generating names</p>
          <p className="text-sm text-muted-foreground">
            This may take a few seconds
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

export default LoadingSpinner