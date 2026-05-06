import React, { useEffect, useRef } from 'react';
import { blogPosts } from '../blogData';

const BlogSection = ({ openModal }) => {
  const observerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    // Initialize blog cards with animation
    cardsRef.current.forEach((card, index) => {
      if (card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
        observer.observe(card);
      }
    });

    return () => {
      cardsRef.current.forEach(card => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  const blogCardData = [
    { week: 1, modal: 'week1', image: 'images/WEEK 1.jpg', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', date: 'Week 1 — The Beginning', title: 'Stepping into the Workplace', excerpt: `This week marked the start of my internship. I learned the organization's rules, adapted to the work environment, and began developing my skills.` },
    { week: 2, modal: 'week2', image: 'images/W2.jpg', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', date: 'Week 2 — Making the Most of Limited Time', title: 'Taking Initiative', excerpt: 'This week was a mix of limited attendance and meaningful small contributions. Even with fewer days in the office, I focused on staying productive and involved.' },
    { week: 3, modal: 'week3', image: 'images/W3.jpg', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', date: 'Week 3 — RESPONSIBILITY', title: 'Building Accuracy Through Practice', excerpt: `This week's internship tasks were centered on clerical work under the supervision of Ma'am Rubs. I was given responsibilities that required patience, focus, and careful attention to detail.` },
    { week: 4, modal: 'week4', image: 'images/W4.jpg', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', date: 'Week 4 — ORGANIZATION', title: 'Improving Accuracy and Efficiency', excerpt: `This week focused on continuing clerical tasks with an emphasis on organizing files and encoding data. With guidance from Ma'am Rubs, I worked on improving accuracy and efficiency in handling office records.` },
    { week: 5, modal: 'week5', image: 'images/W5.jpg', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', date: 'Week 5 — RECORD KEEPING', title: 'Building Efficiency Through Proper Documentation', excerpt: 'This week focused on assisting the staff in maintaining and organizing office documents. My tasks centered on ensuring that records were properly arranged and prepared for daily office needs.' },
    { week: 6, modal: 'week6', image: 'images/W6.jpg', gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', date: 'Week 6 — RECORD MAINTENANCE', title: 'Keeping Information Accurate and Organized', excerpt: 'Facing the inevitable challenges that come with growth. Learning to embrace difficulties as opportunities for deeper learning.' },
    { week: 7, modal: 'week7', image: 'images/W7.jpg', gradient: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)', date: 'Week 7 — Connections', title: 'Building Relationships', excerpt: 'The importance of community becomes clear this week. Connecting with others who share similar goals and aspirations.' },
    { week: 8, modal: 'week8', image: 'images/W8.jpg', gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)', date: 'Week 8 — Assessment', title: 'Halfway Point Analysis', excerpt: 'Two months completed! Taking stock of progress, recalibrating goals, and preparing for the second half of this journey.' },
    { week: 9, modal: 'week9', image: 'images/W9.jpg', gradient: 'linear-gradient(135deg, #fddb92 0%, #d1fdff 100%)', date: 'Week 9 — Deep Dive', title: 'Going Deeper', excerpt: 'Moving beyond surface-level understanding. This week focuses on deep, focused work and mastery of complex concepts.' },
    { week: 10, modal: 'week10', image: 'images/W10.jpg', gradient: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)', date: 'Week 10 — Application', title: 'Putting Knowledge to Work', excerpt: 'Theory meets practice this week. Applying learned concepts to real-world scenarios and seeing tangible results emerge.' },
    { week: 11, modal: 'week11', image: 'images/W11.jpg', gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)', date: 'Week 11 — Innovation', title: 'Creative Problem Solving', excerpt: 'Breaking free from conventional thinking. Exploring creative solutions and innovative approaches to persistent challenges.' },
    { week: 12, modal: 'week12', image: 'images/W12.jpg', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', date: 'Week 12 — Consolidation', title: 'Month Three Review', excerpt: 'Three months of dedicated effort. Consolidating gains, identifying breakthrough moments, and preparing for the final stretch.' },
    { week: 13, modal: 'week13', image: 'images/W13.jpg', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', date: 'Week 13 — Sprint', title: 'Final Push Begins', excerpt: 'The final month starts with intense focus. Channeling all accumulated knowledge and experience toward completing key objectives.' },
    { week: 14, modal: 'week14', image: 'images/hero.JPG', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', date: 'Week 14 — Refinement', title: 'Polishing the Results', excerpt: 'Attention to detail becomes paramount. Refining work, addressing edge cases, and ensuring quality across all deliverables.', badge: 'Week 14' },
    { week: 15, modal: 'week15', image: 'images/hero1.JPG', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', date: 'Week 15 — Celebration', title: 'Acknowledging Progress', excerpt: `Taking time to celebrate the journey. Recognizing how far we've come and expressing gratitude for the growth achieved.`, badge: 'Week 15' },
    { week: 16, modal: 'week16', image: 'images/hero1.JPG', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', date: 'Week 16 — The Finale', title: 'Journey Complete', excerpt: 'Four months of transformation conclude. Final thoughts, key takeaways, and looking forward to what comes next on this lifelong journey of growth.', badge: 'Week 16', featured: true }
  ];

  return (
    <section className="blog-section" id="blog">
      <div className="blog-header">
        <h2 className="section-title">Weekly Blog Posts</h2>
        <p className="section-subtitle">Chronicles of a transformative 16-week journey</p>
      </div>

      <div className="blog-grid">
        {blogCardData.map((card, index) => (
          <article 
            key={card.week}
            className={`blog-card ${card.featured ? 'featured' : ''}`}
            ref={el => cardsRef.current[index] = el}
            onClick={() => openModal(card.modal)}
          >
            <div className="card-image">
              {card.badge && <div className="week-badge">{card.badge}</div>}
              <img 
                src={card.image} 
                alt={`Week ${card.week} - ${card.title}`} 
                className="week-img"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'block';
                }}
              />
              <div 
                className="placeholder-img" 
                style={{ background: card.gradient, display: 'none' }}
              ></div>
            </div>
            <div className="card-content">
              <span className="card-date">{card.date}</span>
              <h3 className="card-title">{card.title}</h3>
              <p className="card-excerpt">{card.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
