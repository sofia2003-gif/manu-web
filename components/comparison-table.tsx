"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, X } from "lucide-react"

const comparison = [
  {
    feature: "Arranque rápido",
    "1:1": true,
    Auditoría: false,
    "Plan 4 semanas": true,
  },
  {
    feature: "Empleabilidad",
    "1:1": false,
    Auditoría: true,
    "Plan 4 semanas": true,
  },
  {
    feature: "Acompañamiento",
    "1:1": false,
    Auditoría: false,
    "Plan 4 semanas": true,
  },
]

export function ComparisonTable() {
  return (
    <Card className="mb-16">
      <CardHeader>
        <CardTitle>Comparativa breve</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">Característica</th>
                <th className="text-center p-4">1:1</th>
                <th className="text-center p-4">Auditoría</th>
                <th className="text-center p-4">Plan 4 semanas</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.feature} className="border-b">
                  <td className="p-4 font-medium">{row.feature}</td>
                  <td className="p-4 text-center">
                    {row["1:1"] ? (
                      <Check className="h-5 w-5 text-primary mx-auto" />
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground mx-auto" />
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {row.Auditoría ? (
                      <Check className="h-5 w-5 text-primary mx-auto" />
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground mx-auto" />
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {row["Plan 4 semanas"] ? (
                      <Check className="h-5 w-5 text-primary mx-auto" />
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground mx-auto" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          <strong>1:1</strong> → arranque rápido • <strong>Auditoría</strong> → empleabilidad •{" "}
          <strong>Plan 4 semanas</strong> → acompañamiento
        </p>
      </CardContent>
    </Card>
  )
}

