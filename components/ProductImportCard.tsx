import React from 'react';
import { Product } from '../types';
import { X, GripVertical, Star } from 'lucide-react';

interface ProductImportCardProps {
  product: Product;
  onRemove: (id: string) => void;
}

const ProductImportCard: React.FC<ProductImportCardProps> = ({ product, onRemove }) => {
  return (
    <div className="group flex items-center bg-white border border-slate-200 rounded-lg p-3 shadow-sm hover:shadow-md transition-all mb-3">
      <div className="mr-3 text-slate-400 cursor-move">
        <GripVertical size={20} />
      </div>
      
      <img 
        src={product.image} 
        alt={product.title} 
        className="w-16 h-16 object-cover rounded-md border border-slate-100 bg-slate-50"
      />
      
      <div className="ml-4 flex-1 min-w-0">
        <h4 className="text-sm font-medium text-slate-900 truncate" title={product.title}>
          {product.title}
        </h4>
        <div className="flex items-center mt-1 space-x-3">
          <span className="text-sm font-semibold text-emerald-600">{product.price}</span>
          <div className="flex items-center text-xs text-amber-500">
            <Star size={12} fill="currentColor" className="mr-1" />
            {product.rating} ({product.reviewCount})
          </div>
        </div>
        <div className="flex gap-2 mt-1 overflow-hidden">
          {product.features.slice(0, 2).map((f, i) => (
            <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-full truncate max-w-[100px]">
              {f}
            </span>
          ))}
        </div>
      </div>

      <button 
        onClick={() => onRemove(product.id)}
        className="ml-2 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
      >
        <X size={18} />
      </button>
    </div>
  );
};

export default ProductImportCard;
