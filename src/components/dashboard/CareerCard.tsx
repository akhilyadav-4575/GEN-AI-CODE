import type { CareerPath } from "@/lib/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle2, Target } from "lucide-react";

interface CareerCardProps {
  career: CareerPath;
}

export function CareerCard({ career }: CareerCardProps) {
  const getBadgeColor = (score: number) => {
    if (score > 90) return "bg-green-500 hover:bg-green-500/80";
    if (score > 75) return "bg-blue-500 hover:bg-blue-500/80";
    return "bg-yellow-500 hover:bg-yellow-500/80";
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          <div>
            <CardTitle>{career.careerTitle}</CardTitle>
            <CardDescription className="mt-1">
              {career.careerDescription}
            </CardDescription>
          </div>
          <Badge className={`text-white ${getBadgeColor(career.matchScore)}`}>
            {career.matchScore}% Match
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger>Skill Gap Analysis</AccordionTrigger>
            <AccordionContent className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  Skills You Have
                </h4>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  {career.skillGap.has.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Skills to Develop
                </h4>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  {career.skillGap.needs.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Recommended Learning Path</AccordionTrigger>
            <AccordionContent>
              <ol className="list-decimal list-inside space-y-3">
                {career.learningPath.map((step) => (
                  <li key={step.step} className="text-muted-foreground">
                    <span className="font-semibold text-foreground">{`Step ${step.step}: `}</span>
                    {step.action}
                  </li>
                ))}
              </ol>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
