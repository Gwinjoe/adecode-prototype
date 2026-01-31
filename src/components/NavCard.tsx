import { Card, CardContent } from "@/components/ui/card";

export function NavCard({ title, description, onClick }: any) {
  return (
    <Card
      className="cursor-pointer hover:shadow-md transition"
      onClick={onClick}
    >
      <CardContent className="p-6 space-y-2">
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
