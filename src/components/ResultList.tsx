import { CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { ResultListProps } from '../types'

const ResultList: React.FC<ResultListProps> = ({ results = [] }) => {
  const handleCopy = (name: string): void => {
    navigator.clipboard.writeText(name)
    // 可以添加一个toast通知
    console.log(`Copied: ${name}`)
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-8">
        <CardTitle className="text-xl mb-2">🎯 Smart Suggestions</CardTitle>
        <CardDescription>
          AI-powered naming suggestions will appear here
        </CardDescription>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-2 flex items-center gap-2">
          🎯 Smart Suggestions
        </h2>
        <p className="text-sm text-gray-600">
          AI-generated names following best practices
        </p>
      </div>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {results.map((result) => (
          <div 
            key={result.id} 
            className="group rounded-xl border border-gray-200 bg-white p-4 hover:border-blue-200 hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-lg font-semibold text-gray-900 bg-gradient-to-r from-blue-50 to-purple-50 px-3 py-2 rounded-lg border">
                {result.name}
              </span>
              <div className="flex items-center gap-3">
                {result.confidence && (
                  <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded-full">
                    {result.confidence}% match
                  </span>
                )}
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleCopy(result.name)}
                  className="opacity-70 group-hover:opacity-100 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 transition-all"
                >
                  📋 Copy
                </Button>
              </div>
            </div>
            {result.reasoning && (
              <p className="text-sm text-gray-600 leading-relaxed">
                💡 {result.reasoning}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ResultList