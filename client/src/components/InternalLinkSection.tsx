import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface RelatedLink {
  title: string;
  description: string;
  href: string;
  emoji: string;
}

interface InternalLinkSectionProps {
  title: string;
  links: RelatedLink[];
}

const InternalLinkSection = ({ title, links }: InternalLinkSectionProps) => {
  return (
    <section className="py-8 md:py-12 bg-neutral-50">
      <div className="container mx-auto px-4">
        <h2 className="font-heading font-bold text-2xl md:text-3xl text-center text-primary mb-8">
          {title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {links.map((link, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-3">{link.emoji}</div>
              <h3 className="font-heading font-bold text-lg text-primary mb-2">
                {link.title}
              </h3>
              <p className="text-neutral-600 mb-4 text-sm">
                {link.description}
              </p>
              <Link href={link.href}>
                <Button variant="outline" size="sm" className="w-full group">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InternalLinkSection;