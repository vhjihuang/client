import { CardHeader, CardTitle, CardDescription } from "./ui/card"

const Header: React.FC = () => {
  return (
    <CardHeader>
      <CardTitle className="flex items-center gap-2">
        <span className="text-2xl">🧠</span>
        DevNamer AI
      </CardTitle>
      <CardDescription>
        Smart naming suggestions for your frontend code - components, functions, variables, and more. 
        Stop wasting time on naming decisions and focus on building great products.
      </CardDescription>
    </CardHeader>
  )
}

export default Header