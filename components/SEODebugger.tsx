import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { validateMetaTags, checkNoIndexIssues, generateSitemap, generateRobotsTxt } from '../utils/seoUtils';

interface SEODebuggerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SEODebugger({ isOpen, onClose }: SEODebuggerProps) {
  const [metaValidation, setMetaValidation] = useState<{ isValid: boolean; missingTags: string[] } | null>(null);
  const [noIndexIssues, setNoIndexIssues] = useState<{ hasIssues: boolean; issues: string[] } | null>(null);

  useEffect(() => {
    if (isOpen) {
      // Run validations
      setMetaValidation(validateMetaTags());
      setNoIndexIssues(checkNoIndexIssues());
    }
  }, [isOpen]);

  const downloadSitemap = () => {
    const sitemap = generateSitemap();
    const sitemapXML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map(page => `  <url>
    <loc>${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

    const blob = new Blob([sitemapXML], { type: 'text/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap.xml';
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadRobotsTxt = () => {
    const robotsTxt = generateRobotsTxt();
    const blob = new Blob([robotsTxt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'robots.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyCurrentPageMeta = () => {
    const metaTags = Array.from(document.querySelectorAll('meta')).map(meta => {
      const name = meta.getAttribute('name') || meta.getAttribute('property');
      const content = meta.getAttribute('content');
      return `${name}: ${content}`;
    }).join('\n');

    navigator.clipboard.writeText(metaTags);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>SEO Debugger - LOOTORY</CardTitle>
              <CardDescription>Check your SEO configuration and indexability</CardDescription>
            </div>
            <Button variant="ghost" onClick={onClose}>×</Button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Meta Tags Validation */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Meta Tags Validation</h3>
            {metaValidation && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant={metaValidation.isValid ? "default" : "destructive"}>
                    {metaValidation.isValid ? "✓ All Required Tags Present" : "⚠ Missing Tags"}
                  </Badge>
                </div>
                {metaValidation.missingTags.length > 0 && (
                  <Alert>
                    <AlertDescription>
                      Missing meta tags: {metaValidation.missingTags.join(', ')}
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            )}
          </div>

          {/* NoIndex Issues */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Indexability Check</h3>
            {noIndexIssues && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant={noIndexIssues.hasIssues ? "destructive" : "default"}>
                    {noIndexIssues.hasIssues ? "⚠ Indexing Issues Found" : "✓ No Indexing Issues"}
                  </Badge>
                </div>
                {noIndexIssues.issues.length > 0 && (
                  <Alert>
                    <AlertDescription>
                      <ul className="list-disc list-inside">
                        {noIndexIssues.issues.map((issue, index) => (
                          <li key={index}>{issue}</li>
                        ))}
                      </ul>
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            )}
          </div>

          {/* Current Page Meta */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Current Page Meta Tags</h3>
            <div className="space-y-2">
              <div className="text-sm bg-gray-100 dark:bg-gray-800 p-3 rounded">
                <strong>Title:</strong> {document.title}
              </div>
              <div className="text-sm bg-gray-100 dark:bg-gray-800 p-3 rounded">
                <strong>Description:</strong> {(document.querySelector('meta[name="description"]') as HTMLMetaElement)?.content || 'Not set'}
              </div>
              <div className="text-sm bg-gray-100 dark:bg-gray-800 p-3 rounded">
                <strong>Robots:</strong> {(document.querySelector('meta[name="robots"]') as HTMLMetaElement)?.content || 'Not set'}
              </div>
              <Button variant="outline" size="sm" onClick={copyCurrentPageMeta}>
                Copy All Meta Tags
              </Button>
            </div>
          </div>

          {/* SEO Files */}
          <div>
            <h3 className="text-lg font-semibold mb-3">SEO Files</h3>
            <div className="space-x-2">
              <Button onClick={downloadSitemap} variant="outline">
                Download Sitemap.xml
              </Button>
              <Button onClick={downloadRobotsTxt} variant="outline">
                Download Robots.txt
              </Button>
            </div>
          </div>

          {/* SEO Recommendations */}
          <div>
            <h3 className="text-lg font-semibold mb-3">SEO Recommendations</h3>
            <div className="space-y-2 text-sm">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded">
                <strong>✓ Public Landing Page:</strong> Your landing page is now visible without authentication, making it indexable by search engines.
              </div>
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded">
                <strong>✓ Meta Tags:</strong> Comprehensive meta tags are set for better search engine understanding.
              </div>
              <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded">
                <strong>✓ Structured Data:</strong> Schema.org markup is included for rich snippets.
              </div>
              <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded">
                <strong>📝 Next Steps:</strong> 
                <ul className="list-disc list-inside mt-1">
                  <li>Submit sitemap to Google Search Console</li>
                  <li>Upload robots.txt to your domain root</li>
                  <li>Set up Google Analytics for tracking</li>
                  <li>Consider adding a blog for content marketing</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}