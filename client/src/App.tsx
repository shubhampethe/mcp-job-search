import { useState, useRef } from 'react'
import './App.css'

type AnalysisType = 'summarization' | 'skills-gap' | 'future-plan' | null

function App() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [selectedAnalysis, setSelectedAnalysis] = useState<AnalysisType>(null)
  const [analysisResult, setAnalysisResult] = useState<string>('')
  const [jobResults, setJobResults] = useState<any[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type === 'application/pdf' && file.size <= 10 * 1024 * 1024) {
      setUploadedFile(file)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type === 'application/pdf' && file.size <= 10 * 1024 * 1024) {
      setUploadedFile(file)
    }
  }

  const handleBrowseClick = () => {
    fileInputRef.current?.click()
  }

  const handleAnalysisSelect = async (type: AnalysisType) => {
    setSelectedAnalysis(type)
    setIsAnalyzing(true)
    // Call your backend API here
    // const result = await fetch('/api/analyze', { method: 'POST', body: formData })
    setIsAnalyzing(false)
  }

  const handleJobSearch = async () => {
    setIsSearching(true)
    // Call your backend API here
    // const results = await fetch('/api/search-jobs', { method: 'POST' })
    setIsSearching(false)
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M16 4L4 10V22L16 28L28 22V10L16 4Z" fill="#0ea5e9" />
                <path d="M16 12L10 15V21L16 24L22 21V15L16 12Z" fill="white" />
              </svg>
            </div>
            <div>
              <h1 className="logo-title">CareerAI</h1>
              <p className="logo-subtitle">Smart Job Recommendations</p>
            </div>
          </div>
          <div className="powered-by">Powered by AI</div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h2 className="hero-title">Your AI-Powered Career Assistant</h2>
        <p className="hero-subtitle">Upload your resume, get personalized insights, and discover your next opportunity</p>
      </section>

      {/* Main Content */}
      <main className="main-content">
        {/* Step 1: Upload Resume */}
        <section className="section">
          <div className="section-header">
            <div className="step-badge">1</div>
            <div>
              <h3 className="section-title">Upload Your Resume</h3>
              <p className="section-description">Start by uploading your resume in PDF format</p>
            </div>
          </div>

          <div
            className={`upload-area ${isDragging ? 'dragging' : ''} ${uploadedFile ? 'uploaded' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {!uploadedFile ? (
              <>
                <div className="upload-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <h4 className="upload-title">Upload Your Resume</h4>
                <p className="upload-text">Drag and drop your resume here, or click to browse</p>
                <p className="upload-hint">Supports PDF files up to 10MB</p>
                <button className="browse-button" onClick={handleBrowseClick}>
                  Browse Files
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  onChange={handleFileSelect}
                  style={{ display: 'none' }}
                />
              </>
            ) : (
              <div className="uploaded-file">
                <div className="file-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="file-info">
                  <p className="file-name">{uploadedFile.name}</p>
                  <p className="file-size">{(uploadedFile.size / 1024).toFixed(2)} KB</p>
                </div>
                <button className="remove-button" onClick={() => setUploadedFile(null)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Step 2: Analysis Options */}
        {uploadedFile && (
          <section className="section">
            <div className="section-header">
              <div className="step-badge">2</div>
              <div>
                <h3 className="section-title">Choose Analysis Type</h3>
                <p className="section-description">Select the type of analysis you want to perform</p>
              </div>
            </div>

            <div className="analysis-options">
              <button
                className={`analysis-card ${selectedAnalysis === 'summarization' ? 'selected' : ''}`}
                onClick={() => handleAnalysisSelect('summarization')}
                disabled={isAnalyzing}
              >
                <div className="analysis-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h4 className="analysis-title">Summarization</h4>
                <p className="analysis-description">Get a concise summary of your resume highlighting key strengths</p>
              </button>

              <button
                className={`analysis-card ${selectedAnalysis === 'skills-gap' ? 'selected' : ''}`}
                onClick={() => handleAnalysisSelect('skills-gap')}
                disabled={isAnalyzing}
              >
                <div className="analysis-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h4 className="analysis-title">Skills Gap</h4>
                <p className="analysis-description">Identify missing skills and areas for improvement</p>
              </button>

              <button
                className={`analysis-card ${selectedAnalysis === 'future-plan' ? 'selected' : ''}`}
                onClick={() => handleAnalysisSelect('future-plan')}
                disabled={isAnalyzing}
              >
                <div className="analysis-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h4 className="analysis-title">Future Plan</h4>
                <p className="analysis-description">Get personalized career roadmap and growth recommendations</p>
              </button>
            </div>

            {isAnalyzing && (
              <div className="loading-state">
                <div className="spinner"></div>
                <p>Analyzing your resume...</p>
              </div>
            )}
          </section>
        )}

        {/* Step 3: Search Jobs */}
        {uploadedFile && selectedAnalysis && (
          <section className="section">
            <div className="section-header">
              <div className="step-badge">3</div>
              <div>
                <h3 className="section-title">Search for Jobs</h3>
                <p className="section-description">Find relevant job opportunities from Naukri and LinkedIn</p>
              </div>
            </div>

            <button
              className="search-button"
              onClick={handleJobSearch}
              disabled={isSearching}
            >
              {isSearching ? (
                <>
                  <div className="spinner-small"></div>
                  Searching Jobs...
                </>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Search Jobs from Naukri & LinkedIn
                </>
              )}
            </button>
          </section>
        )}

        {/* Step 4: Job Results */}
        {jobResults.length > 0 && (
          <section className="section">
            <div className="section-header">
              <div className="step-badge">4</div>
              <div>
                <h3 className="section-title">Job Recommendations</h3>
                <p className="section-description">Top 10 job matches based on your profile</p>
              </div>
            </div>

            <div className="job-results">
              {jobResults.map((job, index) => (
                <div key={index} className="job-card">
                  <div className="job-header">
                    <h4 className="job-title">{job.title}</h4>
                    <span className="job-source">{job.source}</span>
                  </div>
                  <p className="job-company">{job.company}</p>
                  <p className="job-location">{job.location}</p>
                  <p className="job-description">{job.description}</p>
                  <div className="job-footer">
                    <span className="job-salary">{job.salary}</span>
                    <a href={job.url} target="_blank" rel="noopener noreferrer" className="apply-button">
                      Apply Now
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
