import React, { useState, useEffect } from 'react';
import './styles.css';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import BlogSection from './components/BlogSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import Modal from './components/Modal';
import { blogPosts } from './blogData';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openModal = (postId) => {
    const post = blogPosts[postId];
    if (post) {
      setSelectedPost(post);
      setIsModalOpen(true);
      document.body.style.overflow = 'hidden';
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPost(null);
    document.body.style.overflow = '';
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isModalOpen]);

  useEffect(() => {
    document.body.classList.add('loaded');
    return () => document.body.classList.remove('loaded');
  }, []);

  return (
    <div className="App">
      <Navigation 
        isMobileMenuOpen={isMobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
        scrollToSection={scrollToSection}
      />
      
      <main>
        <Hero scrollToSection={scrollToSection} />
        <BlogSection openModal={openModal} />
        <AboutSection />
      </main>

      <Footer scrollToSection={scrollToSection} />

      <Modal 
        isOpen={isModalOpen}
        onClose={closeModal}
        post={selectedPost}
      />
    </div>
  );
}

export default App;
