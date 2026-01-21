import { useState, useMemo } from "react";
import { Search, Calendar, User, ArrowRight, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/common/SEO";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "Business Strategy",
  "Technology",
  "Marketing",
  "Leadership",
  "Case Studies",
  "Industry News",
];

const articles = [
  {
    id: 1,
    title: "10 Strategies to Scale Your Business in 2026",
    excerpt: "Discover proven strategies that successful companies use to achieve sustainable growth and market leadership.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    category: "Business Strategy",
    author: "Sarah Johnson",
    date: "Jan 18, 2026",
    readTime: "8 min read",
  },
  {
    id: 2,
    title: "The Future of AI in Enterprise Solutions",
    excerpt: "How artificial intelligence is transforming business operations and creating new opportunities for innovation.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop",
    category: "Technology",
    author: "Michael Chen",
    date: "Jan 15, 2026",
    readTime: "6 min read",
  },
  {
    id: 3,
    title: "Building a Data-Driven Marketing Strategy",
    excerpt: "Learn how to leverage analytics and customer insights to create campaigns that deliver measurable results.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    category: "Marketing",
    author: "Emily Rodriguez",
    date: "Jan 12, 2026",
    readTime: "7 min read",
  },
  {
    id: 4,
    title: "Leadership in Remote-First Organizations",
    excerpt: "Essential skills and practices for leading distributed teams effectively in the modern workplace.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop",
    category: "Leadership",
    author: "David Kim",
    date: "Jan 10, 2026",
    readTime: "5 min read",
  },
  {
    id: 5,
    title: "How TechCorp Increased Revenue by 300%",
    excerpt: "A deep dive into the transformation journey of a mid-size technology company and the strategies that drove their success.",
    image: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=600&h=400&fit=crop",
    category: "Case Studies",
    author: "Lisa Park",
    date: "Jan 8, 2026",
    readTime: "10 min read",
  },
  {
    id: 6,
    title: "2026 Market Trends: What to Expect",
    excerpt: "Industry experts weigh in on the biggest trends shaping business landscapes this year.",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=400&fit=crop",
    category: "Industry News",
    author: "James Wilson",
    date: "Jan 5, 2026",
    readTime: "6 min read",
  },
  {
    id: 7,
    title: "Cybersecurity Best Practices for SMBs",
    excerpt: "Protect your business from cyber threats with these essential security measures and protocols.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop",
    category: "Technology",
    author: "Amanda Foster",
    date: "Jan 3, 2026",
    readTime: "8 min read",
  },
  {
    id: 8,
    title: "Customer Retention: The Ultimate Guide",
    excerpt: "Why keeping existing customers is more valuable than acquiring new ones, and how to do it right.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    category: "Marketing",
    author: "Robert Chang",
    date: "Dec 28, 2025",
    readTime: "9 min read",
  },
  {
    id: 9,
    title: "Agile Transformation: Lessons Learned",
    excerpt: "Real-world insights from companies that successfully adopted agile methodologies at scale.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
    category: "Business Strategy",
    author: "Nina Patel",
    date: "Dec 22, 2025",
    readTime: "7 min read",
  },
];

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <Layout>
      <SEO
        title="Blog & Resources"
        description="Explore insights, strategies, and industry news to help grow your business. Expert articles on technology, marketing, leadership, and more."
        keywords="business blog, resources, articles, industry insights, business strategy, technology trends"
      />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-4">
              Resources & Insights
            </Badge>
            <h1 className="heading-1 mb-6">
              Blog & <span className="text-accent">Resources</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Stay ahead with expert insights, industry trends, and actionable
              strategies to drive your business forward.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 text-base"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-b border-border sticky top-16 bg-background/95 backdrop-blur-md z-40">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "rounded-full transition-all",
                  selectedCategory === category && "shadow-md"
                )}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section-padding">
        <div className="container-custom">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground mb-4">
                No articles found matching your criteria.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article, index) => (
                <Card
                  key={article.id}
                  className="group overflow-hidden border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-xl animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-accent text-accent-foreground">
                        <Tag className="h-3 w-3 mr-1" />
                        {article.category}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader className="pb-2">
                    <h3 className="text-xl font-semibold line-clamp-2 group-hover:text-accent transition-colors">
                      {article.title}
                    </h3>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <p className="text-muted-foreground line-clamp-3">
                      {article.excerpt}
                    </p>
                  </CardContent>
                  <CardFooter className="flex items-center justify-between text-sm text-muted-foreground border-t border-border/50 pt-4">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {article.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {article.date}
                      </span>
                    </div>
                    <span className="text-accent font-medium">
                      {article.readTime}
                    </span>
                  </CardFooter>
                  <div className="px-6 pb-6">
                    <Button
                      variant="ghost"
                      className="w-full group/btn hover:bg-accent/10"
                    >
                      Read Article
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Load More */}
          {filteredArticles.length > 0 && (
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Articles
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-primary/5">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="heading-3 mb-4">Stay Updated</h2>
            <p className="text-muted-foreground mb-6">
              Subscribe to our newsletter and get the latest insights delivered
              directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Input
                type="email"
                placeholder="Enter your email"
                className="sm:w-80"
              />
              <Button variant="accent">Subscribe</Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
