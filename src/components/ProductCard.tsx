import React, { useRef } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';

export interface Product {
  id: string;
  name: string;
  pitch: string;
  status: 'Live' | 'Beta' | 'In Development';
  tags: string[];
  link: string;
  spoke: boolean;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const IconComponent = product.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const getStatusClass = (status: Product['status']) => {
    switch (status) {
      case 'Live':
        return 'live';
      case 'Beta':
        return 'beta';
      case 'In Development':
        return 'development';
    }
  };

  return (
    <div
      ref={cardRef}
      className={`product-card ${product.spoke ? 'spoke-card' : ''}`}
      onMouseMove={handleMouseMove}
    >
      <div className="card-top">
        <div className="product-icon-container">
          <IconComponent size={24} />
        </div>
        <span className={`status-badge ${getStatusClass(product.status)}`}>
          {product.status}
        </span>
      </div>

      <div className="card-content">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-pitch">{product.pitch}</p>
        <div className="tech-tags">
          {product.tags.map((tag) => (
            <span key={tag} className="tech-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="card-footer">
        <a
          href={product.link}
          target="_blank"
          rel="noopener noreferrer"
          className="product-link"
        >
          {product.status === 'In Development' ? 'View Details' : 'Launch Application'}{' '}
          {product.spoke ? <ExternalLink size={14} /> : <ArrowRight size={14} />}
        </a>
      </div>
    </div>
  );
};
