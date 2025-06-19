import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { insertContactRequestSchema } from "@shared/schema";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { buildingTypes, serviceAreas } from "@/lib/constants";
import { Clock, MapPin, CheckCircle2 } from "lucide-react";
import React, { useState, useEffect } from "react";

interface ContactFormProps {
  initialData?: {
    buildingType?: string;
    message?: string;
  };
}

// Extend the schema to add validation rules
const formSchema = insertContactRequestSchema.extend({
  estimatedInstallDate: z.string().optional().nullable().transform(val => val === null || val === undefined ? undefined : val),
  etaTimeframe: z.string().optional().nullable().transform(val => val === null || val === undefined ? undefined : val),
  message: z.string().optional().nullable().transform(val => val === null || val === undefined ? undefined : val),
  consent: z.boolean({
    required_error: "You must agree to the privacy policy."
  }).refine(val => val === true, {
    message: "You must agree to the privacy policy."
  })
});

type FormValues = z.infer<typeof formSchema>;

const ContactForm: React.FC<ContactFormProps> = ({ initialData }) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hubspotStatus, setHubspotStatus] = useState<{configured: boolean, authUrl: string | null} | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      buildingType: initialData?.buildingType || "",
      estimatedInstallDate: "",
      etaTimeframe: "",
      message: initialData?.message || "",
      consent: false
    }
  });

  const mutation = useMutation({
    mutationFn: (values: Omit<FormValues, 'consent'>) => {
      console.log('🚀 Submitting contact form:', values);
      return apiRequest("POST", "/api/contact", values);
    },
    onSuccess: (data) => {
      console.log('✅ Contact form submission successful:', data);

      toast({
        title: "Success!",
        description: data.message || "Your inquiry has been submitted successfully. We'll contact you within 24 hours.",
        variant: "default",
      });

      // Reset form
      form.reset({
        fullName: "",
        email: "",
        phone: "",
        location: "",
        buildingType: initialData?.buildingType || "",
        estimatedInstallDate: "",
        etaTimeframe: "",
        message: initialData?.message || "",
        consent: false
      });
    },
    onError: (error: any) => {
      console.error('❌ Contact form submission error:', error);

      let errorTitle = "Something went wrong.";
      let errorDescription = "Please try again later or call us directly.";

      if (error?.message) {
        if (error.message.includes('validation') || error.message.includes('Invalid')) {
          errorTitle = "Invalid Form Data";
          errorDescription = "Please check your form data and try again.";
        } else if (error.message.includes('network') || error.message.includes('fetch')) {
          errorTitle = "Connection Error";
          errorDescription = "Please check your internet connection and try again.";
        } else {
          errorDescription = error.message;
        }
      }

      toast({
        title: errorTitle,
        description: errorDescription,
        variant: "destructive",
      });
    }
  });

  function onSubmit(values: FormValues) {
    // Extract consent field before sending to API
    const { consent, ...contactData } = values;
    mutation.mutate(contactData);
  }

    // Check HubSpot OAuth status
    useEffect(() => {
      const checkHubSpotStatus = async () => {
        try {
          const response = await fetch('/api/hubspot/status');
          const data = await response.json();
          if (data.success) {
            setHubspotStatus(data.data);
          }
        } catch (error) {
          console.error('Failed to check HubSpot status:', error);
        }
      };
  
      checkHubSpotStatus();
    }, []);

  return (
    <section className="py-16 bg-white">
      <div id="contact" className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
            Contact Us
          </h2>
          <p className="text-lg text-neutral-700 max-w-3xl mx-auto">
            Reach out to us for a free quote or to discuss your metal building project. We're here to help bring your vision to life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-neutral-100 p-8 rounded-lg shadow-md">
          {hubspotStatus && !hubspotStatus.configured && (
            <div className="flex items-center mb-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div>
                <p className="text-orange-800 font-medium">HubSpot Authorization Needed</p>
                <p className="text-orange-700 text-sm">To save your information, please authorize HubSpot access.</p>
                {hubspotStatus.authUrl && (
                  <Button variant="outline" size="sm" className="mt-2 border-orange-300 text-orange-700 hover:bg-orange-100"
                    onClick={() => window.open(hubspotStatus.authUrl!, '_blank')}>
                    Authorize HubSpot
                  </Button>
                )}
              </div>
            </div>
          )}

            <div className="flex items-center mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-blue-600 mr-3" />
              <div>
                <p className="text-blue-800 font-medium">Simplified Contact Process</p>
                <p className="text-blue-700 text-sm">Your message will be saved and we'll respond within 24 hours</p>
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Your name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="you@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number *</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="(123) 456-7890" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Location (City, County) *</FormLabel>
                        <FormControl>
                          <Input placeholder="Orlando, Orange County" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="buildingType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Building Type *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a Building Type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {buildingTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <FormField
                    control={form.control}
                    name="estimatedInstallDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Estimated Install Date</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="MM/YYYY or season (e.g., Spring 2025)" 
                            value={field.value || ''}
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                            name={field.name}
                            ref={field.ref}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="etaTimeframe"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Time Frame</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="How soon do you need it? (e.g., 3-6 months)" 
                            value={field.value || ''}
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                            name={field.name}
                            ref={field.ref}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Project Details</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us about your project, including desired dimensions and features." 
                          className="min-h-[120px]"
                          value={field.value || ''}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                          name={field.name}
                          ref={field.ref}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="consent"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          I consent to Mission Metal Buildings collecting and storing my information in accordance with the <Link href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link>. *
                        </FormLabel>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full bg-accent hover:bg-accent/90 text-white"
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? "Submitting..." : "Submit"}
                </Button>
              </form>
            </Form>
          </div>

          {/* Contact Information */}
          <div>
            <div className="bg-primary text-white p-8 rounded-lg shadow-md mb-8">
              <h3 className="font-heading font-bold text-2xl mb-4">Get In Touch</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="text-accent mt-1">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">Business Hours</p>
                    <p className="text-neutral-200">Monday - Friday: 8AM - 5PM</p>
                    <p className="text-neutral-200">Saturday & Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-neutral-100 p-8 rounded-lg shadow-md">
              <h3 className="font-heading font-bold text-xl text-primary mb-4">Service Areas</h3>
              <p className="text-neutral-800 mb-4 font-medium">We proudly serve customers throughout Florida, including:</p>

              <div className="grid grid-cols-2 gap-2">
                {serviceAreas.map((area, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="font-medium">{area}</span>
                  </div>
                ))}
              </div>

              <p className="text-neutral-800 mt-4 font-medium">Don't see your area? Contact us - we likely serve your location!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;