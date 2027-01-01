import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 p-6">
      <h1 className="text-4xl font-semibold tracking-tight">Coffee Lab</h1>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Your AI barista</CardTitle>
          <CardDescription>
            Describe a taste and get a drink designed for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button disabled>Coming soon</Button>
        </CardContent>
      </Card>
    </main>
  );
}
