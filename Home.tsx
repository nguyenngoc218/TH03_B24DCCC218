import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProduct } from './ProductContext';
import ProductCard from './ProductCard';
import SearchAndFilter from './SearchAndFilter';
import Pagination from './Pagination';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { products, deleteProduct } = useProduct();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.ten.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'Tất cả' || product.danhMuc === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const currentProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * productsPerPage;
    return filteredProducts.slice(startIndex, startIndex + productsPerPage);
  }, [filteredProducts, currentPage, productsPerPage]);

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Quản lý sản phẩm</h1>
        <button onClick={() => navigate('/add')}>
          Thêm sản phẩm
        </button>
      </div>

      <SearchAndFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <div>
        {currentProducts.length > 0 ? (
          currentProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={deleteProduct}
            />
          ))
        ) : (
          <p>Không tìm thấy sản phẩm nào.</p>
        )}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default Home;