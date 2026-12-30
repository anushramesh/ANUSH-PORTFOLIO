"use client";
import { useState, useCallback } from "react";
import { createPortal } from "react-dom";
// import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward, MdPlayCircle } from "react-icons/md";

const projects = [
  {
    title: 'RepoMind',
    category: 'AI Repository Intelligence Platform',
    tools: 'Python, LangGraph, Qdrant Cloud, FastAPI, PostgreSQL, React Flow',
    description: 'Built a full-stack AI SaaS platform that automatically visualizes codebase architecture, generating interactive structural maps to help developers understand code relations instantly. Implemented semantic search (RAG) with a Qdrant vector database enabling repository-aware Q&A, and integrated an automated AI auditor for bug, performance, and security vulnerability scanning.',
    image: '/images/repomind.png',
    link: 'https://github.com/anushramesh/RepoMind',
    demoVideo: '/videos/repomind_demo.mp4'
  },
  {
    title: 'AI-Based Gas & Smoke Early Warning System',
    category: 'Edge AI & Embedded Systems',
    tools: 'STM32, FastAPI, scikit-learn, UART, Random Forest',
    description: 'Developed a real-time early warning system with STM32 microcontrollers and a FastAPI ML service. Trained a Random Forest classifier on 28,000+ sensor readings to detect hazardous events with 97.15% accuracy and 100% recall. Features a bidirectional command protocol for hardware actuation before critical thresholds are crossed.',
    image: '/images/openlab-dashboard.svg',
    link: 'https://github.com/anushramesh/OPENLAB-PROJECT',
    demoVideo: '/videos/gas_warning_demo.mp4'
  },
  {
    title: 'Biomedical Waste Segregation & Bin Recommendation',
    category: 'Computer Vision & Healthcare AI',
    tools: 'Python, YOLOv11, Roboflow, OpenCV, Power BI, Streamlit',
    description: 'AI-powered biomedical waste monitoring system using YOLOv11 and Roboflow for real-time object detection. Automatically classifies waste items into 8 categories and recommends the correct disposal bin. Achieved 95.5% mAP@50 with 91.4% Precision and 95.4% Recall. Features CSV logging and Power BI dashboards for analytics.',
    image: '/images/bio-waste-app.png',
    link: '/project_report.pdf',
    demoVideo: '/videos/biowaste_demo.mp4'
  },
  {
    title: 'Neural Network Compiler',
    category: 'Compiler Design & Automata Theory',
    tools: 'Python, PyTorch, DFA, Graph Optimization, Benchmarking',
    description: 'Implemented a custom compiler leveraging Deterministic Finite Automata to parse, optimize, and transform neural network execution graphs, reducing operations and memory overhead.',
    image: '/images/nn-compiler.svg',
    link: 'https://github.com/anushramesh/Compiling-Neural-Network-Models-Using-Automata-Theory'
  },
  {
    title: 'AutoIntern AI',
    category: 'AI Job Aggregation Platform',
    tools: 'FastAPI, Scrapy, React, PostgreSQL, Redis, Elasticsearch, BERT',
    description: 'Architected a scalable semantic search platform aggregating thousands of job listings, using BERT embeddings and Elasticsearch to match students with internships using NLP context.',
    image: '/images/autointern.svg',
    link: 'https://github.com/anushramesh/AutoIntern'
  },
  {
    title: 'Live Sign Language Transcript',
    category: 'Computer Vision & Deep Learning',
    tools: 'Python, MediaPipe, LSTM, OpenCV',
    description: 'Developed an LSTM-based neural network leveraging MediaPipe to translate sign language gestures into text in real-time, bridging communication gaps.',
    image: '/images/sign-lang.svg',
    link: 'https://github.com/anushramesh/LIVE-SIGN-LANGUAGE-TRANSCRIPT'
  },
  {
    title: 'Movie Recommendation System',
    category: 'Content Recommendation Engine',
    tools: 'Python, scikit-learn, Pandas, NLTK',
    description: 'Built a hybrid recommendation system using ML and fuzzy logic to deliver personalized movie suggestions, improving relevance based on user preferences.',
    image: '/images/movie-rec.png',
    link: 'https://github.com/anushramesh/MOVIE-RECOMMENDATION-SYSTEM'
  },
  {
    title: 'Cricket Match Predictor',
    category: 'Predictive Machine Learning',
    tools: 'Python, XGBoost, Pandas, Numpy',
    description: 'Engineered an XGBoost classification model to predict live T20 cricket match outcomes, providing real-time probability estimates with high accuracy.',
    image: '/images/cricket.svg',
    link: 'https://github.com/anushramesh/ML-PROJECT'
  },
  {
    title: 'IoT Fire Suppression System',
    category: 'Industrial IoT & Embedded Systems',
    tools: 'ESP32, Raspberry Pi Pico, Arduino, MQTT, HTML/CSS/JavaScript',
    description: 'Constructed an automated hazard monitoring system using MQTT protocols for real-time alerting and physical fire suppression deployment.',
    image: '/images/iot-fire.svg',
    link: 'https://github.com/anushramesh/IoT-Based-Indoor-Hazard-Monitoring-and-Automated-Fire-Suppression-System-Using-MQTT'
  },
  {
    title: '3D Interactive Portfolio',
    category: 'Generative AI & 3D Web',
    tools: 'Next.js, Three.js, TypeScript, GSAP',
    description: 'Designed an immersive web experience with custom 3D models and animations, showcasing technical expertise in frontend performance optimization.',
    image: '/images/portfolio.jpg',
    link: 'https://github.com/anushramesh/ANUSH-PORTFOLIO'
  }
];

const getEmbedUrl = (url: string) => {
  if (url.includes("youtube.com/watch")) {
    const urlParams = new URLSearchParams(new URL(url).search);
    return `https://www.youtube.com/embed/${urlParams.get("v")}`;
  }
  if (url.includes("youtu.be/")) {
    const id = url.split("youtu.be/")[1]?.split("?")[0];
    return `https://www.youtube.com/embed/${id}`;
  }
  if (url.includes("vimeo.com/")) {
    const id = url.split("vimeo.com/")[1]?.split("?")[0];
    return `https://player.vimeo.com/video/${id}`;
  }
  return url;
};

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <p className="carousel-description" style={{ fontSize: '14px', color: '#ccc', margin: '15px 0', lineHeight: '1.5' }}>
                          {project.description}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                        {project.demoVideo && (
                          <button
                            onClick={() => setSelectedVideo(project.demoVideo || null)}
                            className="watch-demo-btn"
                            style={{
                              marginTop: '20px',
                              padding: '10px 20px',
                              background: 'rgba(94, 234, 212, 0.05)',
                              border: '1px solid var(--accentColor)',
                              borderRadius: '8px',
                              color: 'var(--accentColor)',
                              cursor: 'pointer',
                              fontWeight: '500',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '8px',
                              alignSelf: 'flex-start',
                              transition: 'all 0.3s ease'
                            }}
                            data-cursor="disable"
                          >
                            <MdPlayCircle style={{ fontSize: '20px' }} />
                            Watch Demo
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.link}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Video Demo Modal */}
      {selectedVideo && typeof document !== "undefined" && createPortal(
        <div className="video-modal-overlay" onClick={() => setSelectedVideo(null)}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="video-modal-close" onClick={() => setSelectedVideo(null)}>
              &times;
            </button>
            <div className="video-player-container">
              {selectedVideo.includes("youtube.com") || selectedVideo.includes("youtu.be") || selectedVideo.includes("vimeo.com") ? (
                <iframe
                  src={getEmbedUrl(selectedVideo)}
                  title="Project Demo"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <video key={selectedVideo} controls autoPlay muted playsInline preload="auto">
                  <source src={selectedVideo} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default Work;
