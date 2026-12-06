import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Award,
  Clock,
  Flame,
  Search,
  LogOut,
  PlayCircle,
  CheckCircle2,
  FileText,
  Video,
  Download,
  Plus,
  Compass,
  GraduationCap,
  Sparkles,
  ChevronRight,
  User,
  ShieldAlert,
  X,
  MessageSquare
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || '';

export default function MyCourses() {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('my-courses');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCourse, setNewCourse] = useState({ course_code: '', title: '', description: '' });
  const navigate = useNavigate();

  const token = localStorage.getItem('access_token');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetch current user
        const userRes = await fetch(`${API_BASE}/api/users/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (userRes.status === 401) {
          localStorage.removeItem('access_token');
          navigate('/login');
          return;
        }
        const userData = await userRes.json();
        setUser(userData);

        // Fetch enrollments / courses
        const enrollRes = await fetch(`${API_BASE}/api/users/me/enrollments`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (enrollRes.ok) {
          const enrollData = await enrollRes.json();
          setCourses(enrollData);
        }
      } catch (err) {
        console.error('Error loading dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    navigate('/login');
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/api/courses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...newCourse,
          teacher_id: user?.user_id || 1
        })
      });
      if (res.ok) {
        setShowCreateModal(false);
        setNewCourse({ course_code: '', title: '', description: '' });
        // Refresh
        const enrollRes = await fetch(`${API_BASE}/api/users/me/enrollments`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const enrollData = await enrollRes.json();
        setCourses(enrollData);
      } else {
        const error = await res.json();
        alert(error.detail || 'Failed to create course');
      }
    } catch (err) {
      alert('Error creating course: ' + err.message);
    }
  };

  const filteredCourses = courses.filter((c) =>
    (c.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (c.course_code || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sampleLessons = [
    { title: '1. Course Overview & Environment Setup', duration: '14 min', completed: true, videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
    { title: '2. Core Principles & Architecture Patterns', duration: '28 min', completed: true, videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
    { title: '3. Building RESTful APIs with FastAPI & SQLAlchemy', duration: '45 min', completed: false, videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' },
    { title: '4. Frontend Integration with React & Tailwind CSS', duration: '36 min', completed: false, videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4' },
    { title: '5. End-to-End Capstone Project & Deployment', duration: '52 min', completed: false, videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4' }
  ];

  if (loading) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '48px', height: '48px', border: '4px solid #e0e7ff', borderTopColor: '#4f46e5', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 16px' }} />
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b' }}>Loading AuraLearn...</h2>
          <p style={{ color: '#64748b', fontSize: '14px' }}>Preparing your personalized learning workspace</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', color: '#0f172a', display: 'flex', flexDirection: 'column' }}>
      
      {/* ── TOP NAVIGATION BAR ── */}
      <header style={{ height: '70px', background: '#ffffff', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', position: 'sticky', top: 0, zIndex: 40, boxShadow: '0 1px 3px rgba(0,0,0,0.03)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => setActiveTab('my-courses')}>
            <div style={{ width: '38px', height: '38px', background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: '0 4px 10px rgba(79, 70, 229, 0.3)' }}>
              <GraduationCap size={22} />
            </div>
            <span style={{ fontSize: '20px', fontWeight: '800', letterSpacing: '-0.02em', background: 'linear-gradient(135deg, #1e1b4b 0%, #4338ca 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Aura<span style={{ color: '#4f46e5', WebkitTextFillColor: '#4f46e5' }}>Learn</span>
            </span>
          </div>

          <div style={{ position: 'relative', width: '320px' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input
              type="text"
              placeholder="Search courses, lessons, topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%', padding: '9px 12px 9px 38px', borderRadius: '20px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '13px', outline: 'none', transition: 'all 0.2s' }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Gamification Streak & Points */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#fffbeb', border: '1px solid #fef3c7', padding: '6px 14px', borderRadius: '20px' }}>
            <Flame size={18} color="#f59e0b" fill="#f59e0b" />
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#b45309' }}>7 Days Streak</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#eef2ff', border: '1px solid #e0e7ff', padding: '6px 14px', borderRadius: '20px' }}>
            <Sparkles size={16} color="#4f46e5" />
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#4338ca' }}>1,420 XP</span>
          </div>

          {/* User Profile */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingLeft: '16px', borderLeft: '1px solid #e2e8f0' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#4f46e5', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '14px' }}>
              {user?.full_name ? user.full_name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div style={{ lineHeight: '1.2' }}>
              <div style={{ fontSize: '14px', fontWeight: '700', color: '#1e293b' }}>{user?.full_name || 'Student'}</div>
              <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'capitalize', fontWeight: '600' }}>
                <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', marginRight: '5px' }}></span>
                {user?.role || 'student'}
              </div>
            </div>

            <button
              onClick={handleLogout}
              title="Logout"
              style={{ background: '#fee2e2', border: 'none', color: '#ef4444', padding: '8px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: '6px' }}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* ── MAIN CONTENT AREA ── */}
      <div style={{ display: 'flex', flex: 1, maxWidth: '1400px', width: '100%', margin: '0 auto', padding: '28px 32px', gap: '28px' }}>
        
        {/* LEFT / MAIN COLUMN */}
        <div style={{ flex: 1 }}>
          
          {/* Welcome Banner */}
          <div style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #4338ca 100%)', borderRadius: '16px', padding: '28px 32px', color: '#ffffff', position: 'relative', overflow: 'hidden', marginBottom: '28px', boxShadow: '0 10px 25px -5px rgba(49, 46, 129, 0.2)' }}>
            <div style={{ position: 'relative', zIndex: 2, maxWidth: '600px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 255, 255, 0.15)', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', marginBottom: '12px', backdropFilter: 'blur(4px)' }}>
                <Sparkles size={14} color="#fcd34d" />
                <span>Daily Motivation • Ready to learn</span>
              </div>
              <h1 style={{ fontSize: '26px', fontWeight: '800', marginBottom: '8px', letterSpacing: '-0.02em' }}>
                Welcome back, {user?.full_name?.split(' ')[0] || 'Learner'}! 👋
              </h1>
              <p style={{ color: '#c7d2fe', fontSize: '14px', lineHeight: '1.5', marginBottom: '20px' }}>
                You have completed <strong>65%</strong> of your weekly goal. Keep your momentum going and earn the <em>"Fast Finisher"</em> badge today!
              </p>
              {courses.length > 0 && (
                <button
                  onClick={() => setSelectedCourse(courses[0])}
                  style={{ background: '#ffffff', color: '#4338ca', border: 'none', padding: '10px 20px', borderRadius: '10px', fontWeight: '700', fontSize: '14px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                >
                  <PlayCircle size={18} />
                  Resume Learning: {courses[0].title.slice(0, 24)}...
                </button>
              )}
            </div>
          </div>

          {/* Quick Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '28px' }}>
            <div style={{ background: '#ffffff', padding: '20px', borderRadius: '14px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '13px', fontWeight: '600', color: '#64748b' }}>Enrolled Courses</span>
                <BookOpen size={20} color="#4f46e5" />
              </div>
              <div style={{ fontSize: '24px', fontWeight: '800', color: '#0f172a' }}>{courses.length}</div>
            </div>

            <div style={{ background: '#ffffff', padding: '20px', borderRadius: '14px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '13px', fontWeight: '600', color: '#64748b' }}>Avg. Progress</span>
                <CheckCircle2 size={20} color="#10b981" />
              </div>
              <div style={{ fontSize: '24px', fontWeight: '800', color: '#0f172a' }}>
                {courses.length ? Math.round(courses.reduce((acc, c) => acc + (c.progress_percentage || 0), 0) / courses.length) : 0}%
              </div>
            </div>

            <div style={{ background: '#ffffff', padding: '20px', borderRadius: '14px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '13px', fontWeight: '600', color: '#64748b' }}>Study Hours</span>
                <Clock size={20} color="#f59e0b" />
              </div>
              <div style={{ fontSize: '24px', fontWeight: '800', color: '#0f172a' }}>18.4 hrs</div>
            </div>

            <div style={{ background: '#ffffff', padding: '20px', borderRadius: '14px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '13px', fontWeight: '600', color: '#64748b' }}>Earned Badges</span>
                <Award size={20} color="#8b5cf6" />
              </div>
              <div style={{ fontSize: '24px', fontWeight: '800', color: '#0f172a' }}>5</div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0', marginBottom: '20px' }}>
            <div style={{ display: 'flex', gap: '24px' }}>
              <button
                onClick={() => setActiveTab('my-courses')}
                style={{ padding: '12px 4px', fontSize: '15px', fontWeight: '700', border: 'none', background: 'transparent', cursor: 'pointer', color: activeTab === 'my-courses' ? '#4f46e5' : '#64748b', borderBottom: activeTab === 'my-courses' ? '2px solid #4f46e5' : '2px solid transparent' }}
              >
                In Progress ({courses.length})
              </button>
              <button
                onClick={() => setActiveTab('explore')}
                style={{ padding: '12px 4px', fontSize: '15px', fontWeight: '700', border: 'none', background: 'transparent', cursor: 'pointer', color: activeTab === 'explore' ? '#4f46e5' : '#64748b', borderBottom: activeTab === 'explore' ? '2px solid #4f46e5' : '2px solid transparent' }}
              >
                Explore Catalog
              </button>
              <button
                onClick={() => setActiveTab('certificates')}
                style={{ padding: '12px 4px', fontSize: '15px', fontWeight: '700', border: 'none', background: 'transparent', cursor: 'pointer', color: activeTab === 'certificates' ? '#4f46e5' : '#64748b', borderBottom: activeTab === 'certificates' ? '2px solid #4f46e5' : '2px solid transparent' }}
              >
                Certificates
              </button>
            </div>

            {(user?.role === 'admin' || user?.role === 'teacher') && (
              <button
                onClick={() => setShowCreateModal(true)}
                style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <Plus size={16} />
                Create New Course
              </button>
            )}
          </div>

          {/* Courses List */}
          {activeTab === 'my-courses' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
              {filteredCourses.map((course, idx) => (
                <div
                  key={course.course_id || idx}
                  style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden', display: 'flex', flexDirection: 'column', transition: 'all 0.2s', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}
                >
                  {/* Card Header Banner */}
                  <div style={{ height: '110px', background: idx % 2 === 0 ? 'linear-gradient(135deg, #3730a3 0%, #4f46e5 100%)' : 'linear-gradient(135deg, #065f46 0%, #059669 100%)', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: '#fff' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', fontWeight: '800', background: 'rgba(255,255,255,0.2)', padding: '3px 8px', borderRadius: '6px', letterSpacing: '0.05em' }}>
                        {course.course_code || 'CS-MODULE'}
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: '600' }}>
                        {course.progress_percentage || 0}% Completed
                      </span>
                    </div>
                    <div style={{ fontSize: '13px', color: '#e0e7ff', fontWeight: '500' }}>
                      By {course.teacher_name || 'Instructor'}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <h3 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '8px', color: '#0f172a', lineHeight: '1.3' }}>
                      {course.title}
                    </h3>
                    <p style={{ fontSize: '13px', color: '#64748b', lineHeight: '1.5', marginBottom: '16px', flex: 1 }}>
                      {course.description || 'Comprehensive module designed for rapid skill acquisition.'}
                    </p>

                    {/* Progress Bar */}
                    <div style={{ marginBottom: '16px' }}>
                      <div style={{ width: '100%', height: '6px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ width: `${course.progress_percentage || 0}%`, height: '100%', background: '#4f46e5', borderRadius: '4px' }} />
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedCourse(course)}
                      style={{ width: '100%', background: '#eef2ff', color: '#4f46e5', border: '1px solid #e0e7ff', padding: '10px', borderRadius: '8px', fontWeight: '700', fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                    >
                      <PlayCircle size={16} />
                      Continue Learning
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'explore' && (
            <div style={{ background: '#ffffff', borderRadius: '16px', padding: '32px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
              <Compass size={40} color="#4f46e5" style={{ margin: '0 auto 16px' }} />
              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>Explore Course Catalog</h3>
              <p style={{ color: '#64748b', fontSize: '14px', maxWidth: '480px', margin: '0 auto 20px' }}>
                Discover interactive workshops, certifications, and high-impact software engineering paths.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                <span style={{ background: '#f1f5f9', padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>Web Development</span>
                <span style={{ background: '#f1f5f9', padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>Artificial Intelligence</span>
                <span style={{ background: '#f1f5f9', padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>Cloud Architecture</span>
              </div>
            </div>
          )}

          {activeTab === 'certificates' && (
            <div style={{ background: '#ffffff', borderRadius: '16px', padding: '32px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Award size={26} color="#d97706" />
                </div>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a' }}>Verifiable Credentials</h3>
                  <p style={{ color: '#64748b', fontSize: '13px' }}>Digital certificates issued and recorded on course completion.</p>
                </div>
              </div>

              <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <span style={{ fontSize: '11px', fontWeight: '800', background: '#dcfce7', color: '#15803d', padding: '3px 8px', borderRadius: '4px', textTransform: 'uppercase' }}>Verified</span>
                  <h4 style={{ fontSize: '16px', fontWeight: '700', marginTop: '6px' }}>Full-Stack Python & Modern Frontend Certification</h4>
                  <p style={{ color: '#64748b', fontSize: '12px' }}>Issued to {user?.full_name} • Credential ID: AL-2026-98124</p>
                </div>
                <button style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', fontWeight: '600', fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Download size={14} />
                  Download PDF
                </button>
              </div>
            </div>
          )}

        </div>

        {/* RIGHT SIDEBAR COLUMN */}
        <div style={{ width: '340px' }}>
          
          {/* Weekly Goal Widget */}
          <div style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '24px', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>Weekly Target</span>
              <span style={{ fontSize: '13px', color: '#4f46e5', fontWeight: '700' }}>4 / 6 hrs</span>
            </h3>
            <div style={{ width: '100%', height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden', marginBottom: '12px' }}>
              <div style={{ width: '66%', height: '100%', background: 'linear-gradient(90deg, #4f46e5 0%, #818cf8 100%)', borderRadius: '4px' }} />
            </div>
            <p style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.4' }}>
              Study 2 more hours before Sunday to preserve your 7-day streak bonus!
            </p>
          </div>

          {/* Upcoming Assignments / Tasks */}
          <div style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '24px', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Upcoming Tasks</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', paddingBottom: '12px', borderBottom: '1px solid #f1f5f9' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FileText size={16} color="#dc2626" />
                </div>
                <div>
                  <h4 style={{ fontSize: '13px', fontWeight: '700', color: '#1e293b' }}>FastAPI Middleware Quiz</h4>
                  <p style={{ fontSize: '11px', color: '#64748b' }}>Due Tomorrow at 11:59 PM</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FileText size={16} color="#4338ca" />
                </div>
                <div>
                  <h4 style={{ fontSize: '13px', fontWeight: '700', color: '#1e293b' }}>React Component Redesign</h4>
                  <p style={{ fontSize: '11px', color: '#64748b' }}>Due Friday</p>
                </div>
              </div>
            </div>
          </div>

          {/* Instructor Office Hours */}
          <div style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)', borderRadius: '16px', border: '1px solid #bbf7d0', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <MessageSquare size={18} color="#15803d" />
              <span style={{ fontSize: '14px', fontWeight: '700', color: '#15803d' }}>Live Q&A Office Hours</span>
            </div>
            <p style={{ fontSize: '12px', color: '#166534', lineHeight: '1.4', marginBottom: '12px' }}>
              Join Dr. Elena Vance today at 4:00 PM for live interactive code reviews.
            </p>
            <button style={{ width: '100%', background: '#16a34a', color: '#ffffff', border: 'none', padding: '8px', borderRadius: '8px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>
              Join Live Session
            </button>
          </div>

        </div>
      </div>

      {/* ── INTERACTIVE LESSON / VIDEO PLAYER MODAL ── */}
      {selectedCourse && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(6px)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
          <div style={{ background: '#ffffff', width: '1000px', maxWidth: '100%', maxHeight: '90vh', borderRadius: '18px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}>
            
            {/* Modal Header */}
            <div style={{ height: '60px', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', background: '#0f172a', color: '#ffffff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ background: '#4f46e5', fontSize: '11px', fontWeight: '800', padding: '3px 8px', borderRadius: '4px' }}>
                  {selectedCourse.course_code}
                </span>
                <span style={{ fontSize: '15px', fontWeight: '700' }}>{selectedCourse.title}</span>
              </div>
              <button
                onClick={() => setSelectedCourse(null)}
                style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
              
              {/* Left Video Player & Notes Area */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#090d16' }}>
                <div style={{ width: '100%', height: '360px', background: '#000000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <video
                    controls
                    autoPlay
                    src={sampleLessons[activeLessonIndex]?.videoUrl}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </div>
                <div style={{ padding: '20px', background: '#ffffff', flex: 1, overflowY: 'auto' }}>
                  <h3 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '8px', color: '#0f172a' }}>
                    {sampleLessons[activeLessonIndex]?.title}
                  </h3>
                  <p style={{ fontSize: '13px', color: '#64748b', lineHeight: '1.6' }}>
                    In this lesson we cover key implementation patterns, directory organization, state management, and real-time backend communication with FastAPI and Vite.
                  </p>
                </div>
              </div>

              {/* Right Syllabus / Playlist Drawer */}
              <div style={{ width: '340px', borderLeft: '1px solid #e2e8f0', background: '#f8fafc', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
                <div style={{ padding: '16px', borderBottom: '1px solid #e2e8f0', fontWeight: '700', fontSize: '14px', color: '#1e293b' }}>
                  Course Syllabus ({sampleLessons.length} Lessons)
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', padding: '8px' }}>
                  {sampleLessons.map((lesson, i) => (
                    <div
                      key={i}
                      onClick={() => setActiveLessonIndex(i)}
                      style={{
                        padding: '12px',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        background: activeLessonIndex === i ? '#e0e7ff' : '#ffffff',
                        border: activeLessonIndex === i ? '1px solid #c7d2fe' : '1px solid #f1f5f9',
                        transition: 'all 0.15s'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        {lesson.completed ? (
                          <CheckCircle2 size={16} color="#10b981" style={{ marginTop: '2px', flexShrink: 0 }} />
                        ) : (
                          <PlayCircle size={16} color={activeLessonIndex === i ? '#4f46e5' : '#94a3b8'} style={{ marginTop: '2px', flexShrink: 0 }} />
                        )}
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: activeLessonIndex === i ? '700' : '600', color: activeLessonIndex === i ? '#312e81' : '#1e293b', lineHeight: '1.3' }}>
                            {lesson.title}
                          </div>
                          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>
                            {lesson.duration}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ── CREATE COURSE MODAL (Teacher/Admin) ── */}
      {showCreateModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.7)', zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ background: '#fff', width: '480px', borderRadius: '16px', padding: '28px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a' }}>Create New Course</h3>
              <button onClick={() => setShowCreateModal(false)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            <form onSubmit={handleCreateCourse}>
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Course Code (e.g. CS301)</label>
                <input
                  type="text"
                  required
                  value={newCourse.course_code}
                  onChange={(e) => setNewCourse({ ...newCourse, course_code: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px' }}
                />
              </div>
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Course Title</label>
                <input
                  type="text"
                  required
                  value={newCourse.title}
                  onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px' }}
                />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Description</label>
                <textarea
                  rows={3}
                  value={newCourse.description}
                  onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px' }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button type="button" onClick={() => setShowCreateModal(false)} style={{ padding: '10px 16px', background: '#f1f5f9', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" style={{ padding: '10px 20px', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer' }}>Publish Course</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
