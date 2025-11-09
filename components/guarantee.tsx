import { Card, CardContent } from "@/components/ui/card"
import { Shield } from "lucide-react"

export function Guarantee() {
  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardContent className="pt-6">
        <div className="flex items-start gap-4">
          <Shield className="h-8 w-8 text-primary mt-1 flex-shrink-0" />
          <div>
            <h3 className="text-xl font-semibold mb-2">Garantía</h3>
            <p className="text-muted-foreground">
              Si en 7 días sentís que no sumó, te devuelvo el dinero.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

