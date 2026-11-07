import { Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const hours = [
  { day: "Monday", hours: "8:00 AM - 6:00 PM" },
  { day: "Tuesday", hours: "8:00 AM - 6:00 PM" },
  { day: "Wednesday", hours: "8:00 AM - 6:00 PM" },
  { day: "Thursday", hours: "8:00 AM - 6:00 PM" },
  { day: "Friday", hours: "8:00 AM - 6:00 PM" },
  { day: "Saturday", hours: "9:00 AM - 4:00 PM" },
  { day: "Sunday", hours: "Closed" },
]

export default function WorkingHours() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" })

  return (
    <section className="w-full">
      <h2 className="text-3xl font-bold mb-6">Working Hours</h2>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center text-xl">
            <Clock className="mr-2 h-5 w-5 text-primary" />
            Our Schedule
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {hours.map((item) => (
              <div
                key={item.day}
                className={`flex justify-between py-2 border-b last:border-0 ${item.day === today ? "font-medium text-primary" : ""}`}
              >
                <span>{item.day}</span>
                <span>{item.hours}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-muted p-3 rounded-lg">
            <p className="text-sm">
              <strong>Note:</strong> We are closed on public holidays. For emergency services outside regular hours,
              please call our emergency line at (123) 456-7899.
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
