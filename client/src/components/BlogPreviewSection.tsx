import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { trackEvent } from "@/hooks/use-analytics";

const BlogPreviewSection = () => {
  const blogPosts = [
    {
      title: "Hurricane-Proof Steel Buildings: What You Need to Know in Florida",
      excerpt: "Learn how properly engineered steel buildings can withstand Florida's hurricane seasons and protect your investment.",
      date: "July 15, 2025",
      readTime: "5 min read",
      category: "Safety & Engineering",
      slug: "hurricane-proof-steel-buildings-florida"
    },
    {
      title: "Steel vs. Wood: Cost Comparison for Florida Construction",
      excerpt: "A comprehensive analysis of long-term costs, maintenance, and durability between steel and traditional wood construction.",
      date: "July 10, 2025", 
      readTime: "7 min read",
      category: "Cost Analysis",
      slug: "steel-vs-wood-cost-comparison-florida"
    },
    {
      title: "Permits and Codes: Your Guide to Steel Building Regulations in Florida",
      excerpt: "Navigate Florida's building codes and permit requirements for steel construction projects with our complete guide.",
      date: "July 5, 2025",
      readTime: "6 min read", 
      category: "Regulations",
      slug: "florida-steel-building-permits-codes-guide"
    }
  ];

  const handleBlogClick = (slug: string) => {
    trackEvent('blog_click', 'engagement', slug);
    // For now, just show a coming soon message
    alert('Blog section coming soon! This will link to detailed articles about steel buildings.');
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Steel Building Insights & Tips
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Expert advice, industry insights, and practical tips for your Florida steel building project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {blogPosts.map((post, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader>
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <Calendar className="h-4 w-4 mr-2" />
                  {post.date}
                  <Clock className="h-4 w-4 ml-4 mr-2" />
                  {post.readTime}
                </div>
                <div className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium mb-3">
                  {post.category}
                </div>
                <CardTitle className="text-xl group-hover:text-accent transition-colors">
                  {post.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 mb-4">
                  {post.excerpt}
                </CardDescription>
                <Button
                  variant="ghost"
                  className="p-0 h-auto text-accent hover:text-accent/80"
                  onClick={() => handleBlogClick(post.slug)}
                >
                  Read More
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            onClick={() => trackEvent('blog_section_cta', 'engagement', 'view_all')}
            className="bg-accent hover:bg-accent/90 text-white px-8 py-3"
          >
            View All Articles
            <ArrowRight className="h-5 w-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogPreviewSection;