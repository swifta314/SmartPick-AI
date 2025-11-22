import React, { useState } from 'react';
import { GeneratedContent, Product, RoundupConfig } from '../types';
import { Check, Copy, ExternalLink, Save, Share2, Download } from 'lucide-react';

interface EditorProps {
  content: GeneratedContent;
  products: Product[];
  config: RoundupConfig;
  onSave: () => void;
}

const Editor: React.FC<EditorProps> = ({ content, products, config, onSave }) => {
  const [editableContent, setEditableContent] = useState(content);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [copied, setCopied] = useState(false);

  const getProductById = (id: string) => products.find(p => p.id === id);

  const handleCopy = () => {
    // Simple HTML copy simulation
    const html = document.getElementById('article-preview')?.innerHTML;
    if (html) {
      navigator.clipboard.writeText(html);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Toolbar */}
      <div className="h-14 border-b border-slate-200 flex items-center justify-between px-4 bg-slate-50">
        <div className="flex space-x-1 bg-slate-200 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('edit')}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
              activeTab === 'edit' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Editor
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
              activeTab === 'preview' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Preview
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <div className="hidden md:flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium mr-2">
            <Check size={12} className="mr-1" /> SEO Score: 92/100
          </div>
          <button onClick={handleCopy} className="p-2 text-slate-600 hover:bg-slate-200 rounded-md" title="Copy HTML">
            {copied ? <Check size={18} className="text-green-600" /> : <Copy size={18} />}
          </button>
          <button onClick={onSave} className="flex items-center px-3 py-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-medium transition-colors">
            <Save size={16} className="mr-1.5" />
            Save
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-8 max-w-4xl mx-auto w-full">
        <div id="article-preview" className="prose prose-slate max-w-none">
          {/* Title */}
          <h1 className="text-4xl font-bold text-slate-900 mb-6">{editableContent.metaTitle}</h1>
          
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8 italic text-slate-700">
             <span className="font-bold not-italic text-blue-700 block text-xs uppercase tracking-wide mb-1">Meta Description</span>
             {editableContent.metaDescription}
          </div>

          {/* Intro */}
          <div className="mb-8 text-lg leading-relaxed text-slate-700 whitespace-pre-wrap">
            {editableContent.introduction}
          </div>

          {/* Comparison Table */}
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Quick Comparison</h2>
          <div className="overflow-x-auto mb-10 rounded-lg border border-slate-200 shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-700 font-semibold uppercase tracking-wider text-xs">
                <tr>
                  {editableContent.comparisonTable.headers.map((h, i) => (
                    <th key={i} className="px-4 py-3 border-b border-slate-200">{h}</th>
                  ))}
                  <th className="px-4 py-3 border-b border-slate-200">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {editableContent.comparisonTable.rows.map((row, idx) => {
                  const product = getProductById(row.productId);
                  return (
                    <tr key={idx} className="hover:bg-slate-50">
                      {editableContent.comparisonTable.headers.map((h, i) => (
                        <td key={i} className="px-4 py-3 text-slate-600">
                          {row.values[i] || '-'}
                        </td>
                      ))}
                      <td className="px-4 py-3">
                        {product && (
                          <a 
                            href={product.url} 
                            target="_blank" 
                            rel="noreferrer"
                            className="text-indigo-600 font-medium hover:underline flex items-center text-xs"
                          >
                            Check Price <ExternalLink size={10} className="ml-1"/>
                          </a>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Product Reviews */}
          <div className="space-y-12">
            {editableContent.productReviews.map((review, idx) => {
              const product = getProductById(review.productId);
              if (!product) return null;
              
              return (
                <div key={idx} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                  <div className="p-6 md:flex gap-6">
                    <div className="md:w-1/3 flex-shrink-0 mb-4 md:mb-0">
                      <img src={product.image} alt={product.title} className="w-full h-48 object-contain bg-slate-50 rounded-lg border border-slate-100" />
                      <a href={product.url} target="_blank" rel="noreferrer" className="mt-4 w-full block text-center py-2 px-4 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold rounded-lg transition-colors shadow-sm">
                        Check Price on Amazon
                      </a>
                    </div>
                    <div className="md:w-2/3">
                       <div className="flex items-center justify-between mb-2">
                         <h2 className="text-2xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                           {idx + 1}. {product.title}
                         </h2>
                         <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-mono">#{idx + 1}</span>
                       </div>
                       
                       <p className="text-slate-600 mb-6 leading-relaxed">{review.content}</p>
                       
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100">
                           <h4 className="font-semibold text-emerald-800 mb-2 flex items-center">
                             <Check size={16} className="mr-1.5" /> Pros
                           </h4>
                           <ul className="space-y-1">
                             {review.pros.map((p, i) => (
                               <li key={i} className="text-sm text-emerald-700 flex items-start">
                                 <span className="mr-2">•</span> {p}
                               </li>
                             ))}
                           </ul>
                         </div>
                         <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                           <h4 className="font-semibold text-red-800 mb-2 flex items-center">
                             <Share2 size={16} className="mr-1.5 rotate-180" /> Cons
                           </h4>
                            <ul className="space-y-1">
                             {review.cons.map((c, i) => (
                               <li key={i} className="text-sm text-red-700 flex items-start">
                                 <span className="mr-2">•</span> {c}
                               </li>
                             ))}
                           </ul>
                         </div>
                       </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Outro */}
          <div className="mt-12 p-6 bg-slate-50 rounded-xl border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Verdict</h3>
            <p className="text-slate-700 leading-relaxed">{editableContent.conclusion}</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Editor;