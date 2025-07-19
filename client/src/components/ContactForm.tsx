
import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
// Using simplified form schema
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
// Simplified - no backend integration needed
import { useToast } from "@/hooks/use-toast";
import { buildingTypes, serviceAreas } from "@/lib/constants";
import { Clock, MapPin, CheckCircle2, Phone, Mail } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ContactFormProps {
  initialData?: {
    buildingType?: string;
    message?: string;
  };
}

// Simplified form schema for static website
const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  location: z.string().min(2, "Please enter your location"),
  buildingType: z.string().min(1, "Please select a building type"),
  estimatedInstallDate: z.string().optional(),
  etaTimeframe: z.string().optional(),
  message: z.string().optional(),
  consent: z.boolean({
    required_error: "You must agree to the privacy policy."
  }).refine(val => val === true, {
    message: "You must agree to the privacy policy."
  })
});

type FormValues = z.infer<typeof formSchema>;

const ContactForm: React.FC<ContactFormProps> = ({ initialData }) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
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

  const submitContactMutation = useMutation({
    mutationFn: async (data: FormValues) => {
      // Remove consent field as it's not needed in the backend
      const { consent, ...contactData } = data;
      return apiRequest("/api/contact", {
        method: "POST",
        body: JSON.stringify(contactData),
      });
    },
    onSuccess: (data) => {
      toast({
        title: "Thank you for your inquiry!",
        description: "Your message has been submitted successfully and we've been notified. We'll respond within 24 hours. For immediate assistance, call (321) 977-5059.",
        variant: "default",
      });
      
      // Reset form after successful submission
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
      
      // Invalidate contact requests to refresh admin data
      queryClient.invalidateQueries({ queryKey: ["/api/contact"] });
    },
    onError: (error) => {
      console.error("Contact form submission error:", error);
      toast({
        title: "Submission Error",
        description: "There was an issue submitting your form. Please try again or call us directly at (321) 977-5059.",
        variant: "destructive",
      });
    },
  });

  function onSubmit(values: FormValues) {
    submitContactMutation.mutate(values);
  }

  return (
    <section className="py-16 bg-white">
      <div id="contact" className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
            Contact Us
          </h2>
          <p className="text-lg text-neutral-700 max-w-3xl mx-auto">
            Submit your questions or request a quote for your metal building project. We'll respond within 24 hours.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-neutral-100 p-8 rounded-lg shadow-md">
            <div className="flex items-center mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-blue-600 mr-3" />
              <div>
                <p className="text-blue-800 font-medium">Secure Contact Form</p>
                <p className="text-blue-700 text-sm">Your information is safely stored and we'll respond within 24 hours</p>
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
                  disabled={submitContactMutation.isPending}
                  className="w-full bg-accent hover:bg-accent/90 text-white font-bold shadow-lg disabled:opacity-50"
                >
                  {submitContactMutation.isPending ? "Submitting..." : "📧 Submit Inquiry"}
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
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">Call Us</p>
                    <p className="text-neutral-200">(321) 977-5059</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="text-accent mt-1">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">Submit Questions</p>
                    <p className="text-neutral-200">Use the contact form for all inquiries</p>
                  </div>
                </div>
                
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
            
            <div className="bg-accent text-white p-8 rounded-lg shadow-md mb-8">
              <h3 className="font-heading font-bold text-2xl mb-4">Design Your Building</h3>
              <p className="text-white mb-4">Try our interactive 3D Designer to visualize your perfect metal building before you buy.</p>
              <a 
                href="https://design.missionmb.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button className="bg-white text-accent hover:bg-neutral-100 font-bold shadow-lg">
                  🎨 Launch 3D Designer
                </Button>
              </a>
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
