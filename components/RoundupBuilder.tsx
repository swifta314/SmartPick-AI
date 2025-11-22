import React, { useState } from 'react';
import { Plus, ArrowRight, Loader2, Wand2, Link as LinkIcon, AlertCircle } from 'lucide-react';
import { Product, RoundupConfig, GeneratedContent, Roundup } from '../types';
import { MOCK_PRODUCTS, TONES, LANGUAGES, FORMATS } from '../constants';
import ProductImportCard from './ProductImportCard';
import { generateRoundupContent } from '../services/geminiService';
import Editor from './Editor';

interface RoundupBuilderProps {
  onComplete: (roundup: Roundup) => void;
  onCancel: () => void;
}

const RoundupBuilder: React.FC<RoundupBuilderProps> = ({ onComplete, onCancel }) => {
  const [step, setStep] = useState<number>(1);
  const [urlInput, setUrlInput] = useState('');
  const [urlError, setUrlError] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [isImporting, setIsImporting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [config, setConfig] = useState<RoundupConfig>({
    tone: 'Enthusiastic',
    language: 'English (US)',
    format: 'Top 10 List',
    affiliateTag: 'mysite-20'
  });

  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);

  // STEP 1: PRODUCT IMPORT LOGIC
  const handleAddUrl = async () => {
    if (!urlInput.trim()) return;

    // 1. Basic Syntax Validation
    let url: URL;
    try {
      url = new URL(urlInput);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        throw new Error('Invalid protocol');
      }
    } catch (e) {
      setUrlError('Please enter a valid URL starting with http:// or https://');
      return;
    }

    // 2. Domain & Type Validation
    const hostname = url.hostname.toLowerCase();
    const pathname = url.pathname.toLowerCase();

    // Check for supported patterns
    const isDirectImage = /\.(jpg|jpeg|png|webp|gif|svg)$/i.test(pathname);
    const isUnsplash = hostname.includes('images.unsplash.com');
    const isYouTube = hostname.includes('youtube.com') || hostname.includes('youtu.be');
    
    // Supported E-commerce Whitelist
    const isAmazon = hostname.includes('amazon.') || hostname.includes('amzn.to');
    const isEbay = hostname.includes('ebay.');
    const isEtsy = hostname.includes('etsy.com');
    const isAppSumo = hostname.includes('appsumo.com');

    if (!isDirectImage && !isUnsplash && !isYouTube && !isAmazon && !isEbay && !isEtsy && !isAppSumo) {
      setUrlError('Unsupported source. We currently support Amazon, eBay, Etsy, AppSumo, YouTube, or direct Image URLs.');
      return;
    }

    setIsImporting(true);
    setUrlError(null);

    // Simulate scraping delay for UX
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      let extractedImage = '';
      let extractedTitle = '';
      
      // 3. Extraction Logic
      if (isDirectImage || isUnsplash) {
        extractedImage = url.href;
        // Prettify filename to create a title (e.g., "cool-gaming-mouse.jpg" -> "Cool Gaming Mouse")
        const filename = url.pathname.split('/').pop() || 'Imported Product';
        const namePart = filename.split('.')[0];
        extractedTitle = namePart
          .replace(/[-_]/g, ' ')
          .replace(/\b\w/g, l => l.toUpperCase());
          
        if (extractedTitle.length < 3 || extractedTitle.toLowerCase().includes('photo')) {
            extractedTitle = "Imported Image Product";
        }
      } 
      else if (isYouTube) {
        let videoId = url.searchParams.get('v');
        if (!videoId && url.hostname.includes('youtu.be')) {
          videoId = url.pathname.slice(1);
        }
        
        if (videoId) {
          extractedImage = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
          extractedTitle = `Video Review Product (${videoId})`;
        }
      }

      // 4. Smart Mock Selection (Deterministic)
      // If we couldn't extract a real image (e.g. standard Amazon link blocked by CORS), 
      // we use a deterministic hash of the URL to pick a specific mock product.
      let hash = 0;
      for (let i = 0; i < urlInput.length; i++) {
        hash = ((hash << 5) - hash) + urlInput.charCodeAt(i);
        hash |= 0; 
      }
      const mockIndex = Math.abs(hash) % MOCK_PRODUCTS.length;
      const mockProduct = MOCK_PRODUCTS[mockIndex];
      
      const newProduct: Product = {
        ...mockProduct, // Inherit rich features/reviews from mock
        id: Math.random().toString(36).substr(2, 9),
        url: urlInput,
        // Use extracted data if available, otherwise mock
        title: extractedTitle || mockProduct.title,
        image: extractedImage || mockProduct.image,
        price: extractedTitle ? '$' + (Math.floor(Math.random() * 200) + 19).toFixed(2) : mockProduct.price
      };
      
      setProducts(prev => [...prev, newProduct]);
      setUrlInput('');
    } catch (err) {
      console.error(err);
      setUrlError("Failed to process URL. Please try again.");
    } finally {
      setIsImporting(false);
    }
  };

  const handleAddDemoData = () => {
     setProducts([...products, ...MOCK_PRODUCTS.map(p => ({...p, id: Math.random().toString(36).substr(2,9)}))]);
  };

  const handleRemoveProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // STEP 2: GENERATION LOGIC
  const handleGenerate = async () => {
    if (products.length === 0) return;
    setIsGenerating(true);
    try {
      const content = await generateRoundupContent(products, config);
      setGeneratedContent(content);
      setStep(3);
    } catch (e) {
      alert("Failed to generate content. Please check your API key and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  // STEP 3: SAVE LOGIC
  const handleSave = () => {
    if (!generatedContent) return;
    const newRoundup: Roundup = {
      id: Date.now().toString(),
      title: generatedContent.metaTitle,
      date: new Date().toISOString(),
      status: 'Published', // Simulating immediate publish
      products: products,
      config: config,
      content: generatedContent
    };
    onComplete(newRoundup);
  };

  // RENDER HELPERS
  const renderProgressBar = () => (
    <div className="w-full bg-slate-200 h-1 mb-8">
      <div 
        className="bg-indigo-600 h-1 transition-all duration-500 ease-in-out" 
        style={{ width: `${(step / 3) * 100}%` }}
      />
    </div>
  );

  if (step === 3 && generatedContent) {
    return (
      <Editor 
        content={generatedContent} 
        products={products} 
        config={config} 
        onSave={handleSave} 
      />
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden min-h-[600px] flex flex-col">
      {renderProgressBar()}

      <div className="flex-1 p-8 max-w-3xl mx-auto w-full">
        {/* HEADER */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900">
            {step === 1 ? 'Select Products' : 'Configure AI Writer'}
          </h2>
          <p className="text-slate-500 mt-2">
            {step === 1 
              ? 'Import products from Amazon, eBay, or Etsy URLs.' 
              : 'Customize the tone, language, and formatting rules.'}
          </p>
        </div>

        {step === 1 ? (
          <div className="space-y-6">
            {/* INPUT */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LinkIcon className={`h-5 w-5 ${urlError ? 'text-red-400' : 'text-slate-400'}`} />
                </div>
                <input
                  type="text"
                  className={`block w-full pl-10 pr-3 py-3 border rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 sm:text-sm transition-colors ${
                    urlError 
                      ? 'border-red-300 focus:ring-red-500 focus:border-red-500 text-red-900' 
                      : 'border-slate-300 focus:ring-indigo-500 focus:border-indigo-500'
                  }`}
                  placeholder="Paste URL (e.g., image link, YouTube, or product page)..."
                  value={urlInput}
                  onChange={(e) => {
                    setUrlInput(e.target.value);
                    if (urlError) setUrlError(null);
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddUrl()}
                />
                {urlError && (
                  <div className="absolute top-full left-0 mt-2 z-10 w-full animate-in fade-in slide-in-from-top-1">
                    <div className="bg-red-50 text-red-600 text-xs px-3 py-2 rounded-lg border border-red-200 shadow-lg flex items-center">
                      <AlertCircle size={14} className="mr-2 flex-shrink-0" />
                      <span>{urlError}</span>
                    </div>
                  </div>
                )}
              </div>
              <button
                onClick={handleAddUrl}
                disabled={isImporting || !urlInput.trim()}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-slate-900 hover:bg-slate-800 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed min-w-[100px] justify-center"
              >
                {isImporting ? (
                  <>
                    <Loader2 className="animate-spin mr-2" size={18} />
                    <span className="text-xs">Scraping</span>
                  </>
                ) : (
                  <>
                    <Plus size={20} className="mr-1" /> Add
                  </>
                )}
              </button>
            </div>

            <div className="flex justify-between items-center mt-2">
               <span className="text-xs text-slate-500 font-medium uppercase tracking-wide">Added Products ({products.length})</span>
               {products.length === 0 && (
                 <button onClick={handleAddDemoData} className="text-xs text-indigo-600 hover:underline">
                   Load Demo Data
                 </button>
               )}
            </div>

            {/* LIST */}
            <div className="min-h-[300px] max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {products.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-lg p-8">
                  <Wand2 size={48} className="mb-4 text-slate-300" />
                  <p>No products added yet.</p>
                  <p className="text-sm">Paste a URL above to get started.</p>
                </div>
              ) : (
                products.map(p => (
                  <ProductImportCard key={p.id} product={p} onRemove={handleRemoveProduct} />
                ))
              )}
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button
                onClick={() => setStep(2)}
                disabled={products.length === 0}
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Next Step <ArrowRight className="ml-2" size={18} />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* CONFIG FORM */}
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tone of Voice</label>
                <select
                  value={config.tone}
                  onChange={(e) => setConfig({ ...config, tone: e.target.value as any })}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border"
                >
                  {TONES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Language</label>
                <select
                  value={config.language}
                  onChange={(e) => setConfig({ ...config, language: e.target.value })}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border"
                >
                  {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Article Format</label>
                <select
                  value={config.format}
                  onChange={(e) => setConfig({ ...config, format: e.target.value as any })}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border"
                >
                  {FORMATS.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Affiliate Tag (Optional)</label>
                <input
                  type="text"
                  value={config.affiliateTag}
                  onChange={(e) => setConfig({...config, affiliateTag: e.target.value})}
                  className="mt-1 block w-full pl-3 pr-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="e.g., tag-20"
                />
              </div>

            </div>

            {/* Generating State Overlay or Buttons */}
            {isGenerating ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="animate-spin text-indigo-600 mb-4" size={48} />
                <h3 className="text-lg font-medium text-slate-900">Generating your masterpiece...</h3>
                <p className="text-slate-500 mt-1">This takes about 20-40 seconds.</p>
              </div>
            ) : (
              <div className="flex justify-between pt-6 border-t border-slate-100">
                <button
                  onClick={() => setStep(1)}
                  className="text-slate-600 hover:text-slate-900 font-medium px-4 py-2"
                >
                  Back
                </button>
                <button
                  onClick={handleGenerate}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-md text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none transition-all transform hover:scale-105"
                >
                  <Wand2 className="mr-2" size={18} />
                  Generate Article
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RoundupBuilder;