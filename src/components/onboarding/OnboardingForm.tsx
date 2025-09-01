"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useAppContext } from "@/hooks/useAppContext";
import { QUALIFICATIONS, STREAMS, INTERESTS, SKILLS } from "@/lib/constants";
import type { UserProfile } from "@/lib/types";

const formSchema = z.object({
  qualification: z.string().min(1, "Qualification is required"),
  stream: z.string().optional(),
  degree: z.string().optional(),
  subjects: z.string().min(1, "Please list key subjects"),
  interests: z.array(z.string()).min(1, "Select at least one interest"),
  skills: z.record(z.string()).refine(
    (val) => Object.values(val).some(v => v), 
    { message: "Please rate at least one skill" }
  ),
});

const steps = [
  { id: 1, title: "Academics", fields: ["qualification", "stream", "degree", "subjects"] },
  { id: 2, title: "Interests & Hobbies", fields: ["interests"] },
  { id: 3, title: "Self-Assessed Skills", fields: ["skills"] },
];

export function OnboardingForm() {
  const { saveProfile } = useAppContext();
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      qualification: "",
      stream: "",
      degree: "",
      subjects: "",
      interests: [],
      skills: {},
    },
  });

  const qualification = form.watch("qualification");

  const nextStep = async () => {
    const fields = steps[currentStep].fields;
    const isValid = await form.trigger(fields as any);
    if (isValid) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
        setIsAnimating(false);
      }, 300);
    }
  };

  const prevStep = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep((prev) => prev - 1);
      setIsAnimating(false);
    }, 300);
  };

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    const profileData: UserProfile = {
      ...data,
      skills: data.skills as UserProfile['skills']
    };
    saveProfile(profileData);
  };

  const progress = ((currentStep + 1) / steps.length) * 100;
  
  const slideVariants = {
    hidden: (direction: number) => ({ x: `${direction * 100}%`, opacity: 0 }),
    visible: { x: 0, opacity: 1 },
    exit: (direction: number) => ({ x: `${direction * -100}%`, opacity: 0 }),
  };
  const [direction, setDirection] = useState(1);

  return (
    <Card className="w-full max-w-2xl mx-auto my-8">
      <CardHeader>
        <CardTitle>Tell us about yourself</CardTitle>
        <CardDescription>This will help us personalize your career path.</CardDescription>
        <Progress value={progress} className="mt-4" />
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="overflow-hidden">
          <CardContent>
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentStep}
                custom={direction}
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                {currentStep === 0 && (
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="qualification"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Highest Qualification</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger><SelectValue placeholder="Select qualification" /></SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {QUALIFICATIONS.map((q) => <SelectItem key={q} value={q}>{q}</SelectItem>)}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {qualification === "Class 12th" && (
                       <FormField
                        control={form.control}
                        name="stream"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Stream</FormLabel>
                             <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger><SelectValue placeholder="Select stream" /></SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {STREAMS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                    {qualification === "Graduate" && (
                      <FormField
                        control={form.control}
                        name="degree"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Degree and Major</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., B.Tech in Computer Science" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                    <FormField
                      control={form.control}
                      name="subjects"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Key Subjects & Performance</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Excellent in Physics, Good in Maths" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}
                {currentStep === 1 && (
                  <FormField
                    control={form.control}
                    name="interests"
                    render={() => (
                      <FormItem>
                        <div className="mb-4">
                            <FormLabel className="text-base">Interests & Hobbies</FormLabel>
                            <p className="text-sm text-muted-foreground">Select all that apply.</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {INTERESTS.map((interest) => (
                          <FormField
                            key={interest}
                            control={form.control}
                            name="interests"
                            render={({ field }) => {
                              return (
                                <FormItem key={interest} className="flex flex-row items-start space-x-3 space-y-0">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value?.includes(interest)}
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? field.onChange([...field.value, interest])
                                          : field.onChange(
                                              field.value?.filter(
                                                (value) => value !== interest
                                              )
                                            )
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="font-normal">{interest}</FormLabel>
                                </FormItem>
                              )
                            }}
                          />
                        ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
                {currentStep === 2 && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-medium">Soft Skills</h3>
                            <div className="space-y-4 mt-2">
                                {SKILLS.soft.map(skill => (
                                    <Controller
                                        key={skill}
                                        name={`skills.${skill}`}
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem className="space-y-3">
                                                <FormLabel>{skill}</FormLabel>
                                                <FormControl>
                                                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex space-x-4">
                                                        <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="Beginner" /></FormControl><FormLabel className="font-normal">Beginner</FormLabel></FormItem>
                                                        <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="Intermediate" /></FormControl><FormLabel className="font-normal">Intermediate</FormLabel></FormItem>
                                                        <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="Advanced" /></FormControl><FormLabel className="font-normal">Advanced</FormLabel></FormItem>
                                                    </RadioGroup>
                                                </FormControl>
                                            </FormItem>
                                        )}
                                    />
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-medium">Hard Skills</h3>
                            <div className="space-y-4 mt-2">
                                {SKILLS.hard.map(skill => (
                                    <Controller
                                        key={skill}
                                        name={`skills.${skill}`}
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem className="space-y-3">
                                                <FormLabel>{skill}</FormLabel>
                                                <FormControl>
                                                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex space-x-4">
                                                        <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="Beginner" /></FormControl><FormLabel className="font-normal">Beginner</FormLabel></FormItem>
                                                        <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="Intermediate" /></FormControl><FormLabel className="font-normal">Intermediate</FormLabel></FormItem>
                                                        <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="Advanced" /></FormControl><FormLabel className="font-normal">Advanced</FormLabel></FormItem>
                                                    </RadioGroup>
                                                </FormControl>
                                            </FormItem>
                                        )}
                                    />
                                ))}
                            </div>
                        </div>
                         <FormMessage>{form.formState.errors.skills?.message}</FormMessage>
                    </div>
                )}
              </motion.div>
            </AnimatePresence>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button type="button" variant="ghost" onClick={()=>{ setDirection(-1); prevStep() }} disabled={currentStep === 0}>
              Back
            </Button>
            {currentStep < steps.length - 1 && (
              <Button type="button" onClick={() => { setDirection(1); nextStep() }}>
                Next
              </Button>
            )}
            {currentStep === steps.length - 1 && (
              <Button type="submit" className="bg-accent hover:bg-accent/80">
                Forge My Future
              </Button>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
