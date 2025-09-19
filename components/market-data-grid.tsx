import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

const marketData = [
  {
    name: "Gold",
    symbol: "XAU/USD",
    price: "$2,778.30",
    change: "+0.19%",
    changeValue: "+$5.27",
    isPositive: true,
    icon: "🥇",
  },
  {
    name: "Crude Oil",
    symbol: "WTI",
    price: "$67.46",
    change: "−5.87%",
    changeValue: "−$4.20",
    isPositive: false,
    icon: "🛢️",
  },
  {
    name: "USA Tech 100",
    symbol: "NAS100",
    price: "$20,619.14",
    change: "+0.70%",
    changeValue: "+$143.25",
    isPositive: true,
    icon: "📈",
  },
  {
    name: "Nvidia",
    symbol: "NVDA",
    price: "$143.14",
    change: "+1.24%",
    changeValue: "+$1.75",
    isPositive: true,
    icon: "💻",
  },
  {
    name: "Natural Gas",
    symbol: "NG",
    price: "$2.94",
    change: "−3.78%",
    changeValue: "−$0.12",
    isPositive: false,
    icon: "🔥",
  },
  {
    name: "Germany 40",
    symbol: "DAX",
    price: "€19,507.9",
    change: "−0.05%",
    changeValue: "−€9.75",
    isPositive: false,
    icon: "🇩🇪",
  },
]

export function MarketDataGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {marketData.map((item, index) => (
        <Card key={index} className="transition-all hover:shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="text-lg">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm text-card-foreground">{item.name}</h3>
                  <p className="text-xs text-muted-foreground">{item.symbol}</p>
                </div>
              </div>
              {item.isPositive ? (
                <TrendingUp className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
            </div>

            <div className="space-y-1">
              <p className="text-lg font-bold text-card-foreground">{item.price}</p>
              <div className="flex items-center space-x-2">
                <span className={`text-sm font-medium ${item.isPositive ? "text-green-600" : "text-red-600"}`}>
                  {item.change}
                </span>
                <span className={`text-xs ${item.isPositive ? "text-green-500" : "text-red-500"}`}>
                  {item.changeValue}
                </span>
              </div>
            </div>

            {/* Simple sparkline placeholder */}
            <div className="mt-3 h-8 flex items-end space-x-1">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-1 rounded-sm ${item.isPositive ? "bg-green-200" : "bg-red-200"}`}
                  style={{
                    height: `${Math.random() * 100 + 20}%`,
                  }}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
