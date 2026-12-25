
import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import {
  Bell, Bookmark, Check, Clapperboard, Compass,
  Ellipsis, Heart, Home, Mail, MessageCircle,
  MoreHorizontal, Play, Plus, Search, Settings,
  Share2, SlidersHorizontal, Sparkles, UserRound,
  Users, Video, X, Repeat2
} from 'lucide-react';

const options = {
  method: 'GET',
  url: 'https://twitter-x-api.p.rapidapi.com/api/v2/user/medias',
  params: {
    user_id: '17919972',
    type: 'video'
  },
  headers: {
    'x-rapidapi-key': 'a4cb3b6671msh987f1c4117fbdf4p1bc6a7jsn94c2c1640961',
    'x-rapidapi-host': 'twitter-x-api.p.rapidapi.com'
  }
};


const menu = [
  [Home, 'Home'],
  [Compass, 'Explore'],
  [Bell, 'Notifications'],
  [Mail, 'Messages'],
  [Clapperboard, 'Videos'],
  [Bookmark, 'Bookmarks'],
  [Users, 'Communities'],
  [UserRound, 'Profile'],
  [MoreHorizontal, 'More']
];

function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [active, setActive] = useState('Videos');
  const [tab, setTab] = useState('For you');
  const [search, setSearch] = useState('');
  const [liked, setLiked] = useState([]);
  const [saved, setSaved] = useState([]);
  const [following, setFollowing] = useState([]);
  const [draft, setDraft] = useState('');
  const [notice, setNotice] = useState('');
  const [showCompose, setShowCompose] = useState(false);

  const getVideos = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await axios.request(options);

      console.log('API RESPONSE:', response.data);

      const data = response.data;

      const result =
        data?.data?.media ||
        data?.data?.videos ||
        data?.data?.items ||
        (Array.isArray(data?.data) ? data.data : null) ||
        data?.media ||
        data?.videos ||
        data?.items ||
        (Array.isArray(data) ? data : []);

      setVideos(Array.isArray(result) ? result : []);

    } catch (err) {
      console.log('API ERROR:', err.response?.data || err.message);

      setError(
        err.response?.data?.message ||
        'API bilan bog‘lanishda xatolik!'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getVideos();
  }, []);

  const getVideoUrl = (video) => {
    const variants =
      video.video_info?.variants ||
      video.video?.variants ||
      video.variants ||
      [];

    return (
      variants.find(
        item => item.content_type === 'video/mp4' && item.url
      )?.url ||
      video.video_url ||
      video.url ||
      ''
    );
  };

  const getImage = (video) => {
    return (
      video.media_url_https ||
      video.media_url ||
      video.thumbnail ||
      video.preview_image_url ||
      video.video_info?.thumbnail ||
      ''
    );
  };

  const getText = (video) => {
    return (
      video.text ||
      video.full_text ||
      video.caption ||
      'X Video'
    );
  };

  const filtered = useMemo(() => {
    return videos.filter(video => {
      const text = getText(video).toLowerCase();
      const matchesSearch = text.includes(search.toLowerCase());
      const matchesSaved =
        active !== 'Bookmarks' ||
        saved.includes(video.id);

      return matchesSearch && matchesSaved;
    });
  }, [videos, search, active, saved]);

  const toggle = (list, setList, id) => {
    setList(old =>
      old.includes(id)
        ? old.filter(item => item !== id)
        : [...old, id]
    );
  };

  const notify = (message) => {
    setNotice(message);
    setTimeout(() => setNotice(''), 2500);
  };

  const publish = () => {
    if (!draft.trim()) return;

    const item = {
      id: Date.now(),
      text: draft,
      name: 'Asadbek',
      handle: '@your_account'
    };

    setVideos(old => [item, ...old]);
    setDraft('');
    setShowCompose(false);
    setActive('Videos');
    notify('Post published!');
  };

  return (
    <div className="app-shell">


      <aside className="left-sidebar">

        <a
          className="brand"
          href="#"
          onClick={e => {
            e.preventDefault();
            setActive('Videos');
          }}
        >
          𝕏
        </a>

        <nav className="main-nav">

          {menu.map(([Icon, label]) => (
            <button
              key={label}
              className={`nav-link ${
                active === label ? 'selected' : ''
              }`}
              onClick={() => setActive(label)}
            >
              <Icon size={25} />
              <span>{label}</span>
            </button>
          ))}

        </nav>

        <button
          className="post-button"
          onClick={() => setShowCompose(true)}
        >
          Post
        </button>

        <button
          className="profile-mini"
          onClick={() => setActive('Profile')}
        >
          <span className="avatar own">A</span>

          <span className="profile-text">
            <b>Asadbek</b>
            <small>@your_account</small>
          </span>

          <MoreHorizontal size={19} />
        </button>

      </aside>


      <main className="feed-column">

        <header className="mobile-header">
          <span className="avatar own">A</span>
          <b>𝕏</b>
          <Settings size={20} />
        </header>

        <div className="feed-top">

          <div className="page-title">
            <h1>
              {active === 'Bookmarks' ? 'Bookmarks' : active}
            </h1>

            <button
              className="icon-button"
              onClick={getVideos}
            >
              <SlidersHorizontal size={19} />
            </button>
          </div>

          <div className="tabs">

            <button
              className={tab === 'For you' ? 'tab active' : 'tab'}
              onClick={() => setTab('For you')}
            >
              For you
            </button>

            <button
              className={tab === 'Following' ? 'tab active' : 'tab'}
              onClick={() => setTab('Following')}
            >
              Following
            </button>

          </div>

        </div>


        <section className="composer">

          <span className="avatar own">A</span>

          <div className="composer-content">

            <button
              className="composer-placeholder"
              onClick={() => setShowCompose(true)}
            >
              What is happening?!
            </button>

            <div className="composer-bottom">

              <div className="composer-tools">
                <button onClick={() => notify('Media upload needs backend')}>
                  <Video size={19} />
                </button>

                <button onClick={() => setDraft(d => d + ' ✨')}>
                  <Sparkles size={19} />
                </button>
              </div>

              <button
                className="small-post"
                onClick={() => setShowCompose(true)}
              >
                Post
              </button>

            </div>
          </div>

        </section>

        <div className="feed-label">
          <span>Discover videos</span>
          <span className="live-dot">● LIVE FEED</span>
        </div>


        {loading && (
          <div className="empty-state">
            <h3>Loading videos...</h3>
          </div>
        )}


        {!loading && error && (
          <div className="empty-state">
            <h2>Something went wrong</h2>
            <p>{error}</p>

            <button className="small-post" onClick={getVideos}>
              Try again
            </button>
          </div>
        )}


        {!loading && !error && filtered.length === 0 && (
          <div className="empty-state">
            <Bookmark size={30} />
            <h2>No videos found</h2>
            <p>Try another search or check back later.</p>
          </div>
        )}

        {/* VIDEOS */}

        {!loading && !error && filtered.map((video, index) => {

          const videoUrl = getVideoUrl(video);
          const image = getImage(video);
          const id = video.id || video.rest_id || index;

          return (
            <article className="post-card" key={id}>

              <div className="post-avatar">
                {video.user?.profile_image_url || '𝕏'}
              </div>

              <div className="post-body">

                <div className="post-heading">

                  <div className="author">
                    <b>
                      {video.user?.name || 'X User'}
                    </b>

                    <span className="verified">
                      <Check size={11} />
                    </span>

                    <small>
                      @{video.user?.screen_name || 'user'}
                    </small>
                  </div>

                  <button
                    className="icon-button"
                    onClick={() => notify('More options')}
                  >
                    <Ellipsis size={20} />
                  </button>

                </div>

                <p className="post-copy">
                  {getText(video)}
                </p>

                {videoUrl ? (
                  <div className="video-frame">

                    <video
                      controls
                      preload="metadata"
                      poster={image || undefined}
                    >
                      <source src={videoUrl} type="video/mp4" />
                      Your browser does not support video.
                    </video>

                    <span className="video-tag">
                      <Play size={12} fill="currentColor" />
                      VIDEO
                    </span>

                  </div>
                ) : (
                  <div className="no-video">
                    Video URL not found
                  </div>
                )}

                <div className="post-stats">
                  <span>
                    {video.views || 0} views
                  </span>
                </div>

                <div className="post-actions">

                  <button onClick={() => notify('Reply feature')}>
                    <MessageCircle size={18} />
                  </button>

                  <button onClick={() => notify('Reposted')}>
                    <Repeat2 size={18} />
                  </button>

                  <button
                    className={liked.includes(id) ? 'liked' : ''}
                    onClick={() => toggle(liked, setLiked, id)}
                  >
                    <Heart
                      size={18}
                      fill={liked.includes(id) ? 'currentColor' : 'none'}
                    />
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(window.location.href);
                      notify('Link copied');
                    }}
                  >
                    <Share2 size={18} />
                  </button>

                  <button
                    className={saved.includes(id) ? 'saved' : ''}
                    onClick={() => toggle(saved, setSaved, id)}
                  >
                    <Bookmark
                      size={18}
                      fill={saved.includes(id) ? 'currentColor' : 'none'}
                    />
                  </button>

                </div>

              </div>

            </article>
          );
        })}

        <footer className="feed-footer">
          You’re all caught up. ✦
        </footer>

      </main>


      <aside className="right-sidebar">

        <div className="search-box">
          <Search size={19} />

          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search videos"
          />
        </div>

        <section className="right-card premium-card">
          <Sparkles size={22} />
          <h2>Subscribe to Premium</h2>
          <p>
            Get a better experience with fewer limits and more features.
          </p>

          <button onClick={() => notify('Premium information')}>
            Subscribe
          </button>
        </section>

        <section className="right-card trends">
          <h2>What’s happening</h2>

          {[
            'Technology',
            '#WebDevelopment',
            'Design inspiration',
            'Video creators'
          ].map((item, index) => (
            <button
              className="trend-row"
              key={item}
              onClick={() => setSearch(item.replace('#', ''))}
            >
              <small>{index + 1} · Trending</small>
              <b>{item}</b>
              <small>Explore what people are talking about</small>
            </button>
          ))}

        </section>

        <section className="right-card suggestions">

          <h2>Who to follow</h2>

          {[
            ['🧑‍💻', 'Frontend Daily', '@frontenddaily'],
            ['📷', 'Visual Stories', '@visualstories'],
            ['🚀', 'Build in Public', '@buildinpublic']
          ].map(([emoji, name, handle]) => (

            <div className="follow-row" key={handle}>

              <span className="suggest-avatar">
                {emoji}
              </span>

              <span className="follow-name">
                <b>{name}</b>
                <small>{handle}</small>
              </span>

              <button
                className={following.includes(handle) ? 'following' : ''}
                onClick={() => toggle(following, setFollowing, handle)}
              >
                {following.includes(handle) ? 'Following' : 'Follow'}
              </button>

            </div>

          ))}

        </section>

        <div className="legal">
          Terms of Service · Privacy Policy · Cookie Policy
          <br />
          Accessibility · © 2026 X Videos
        </div>

      </aside>


      {showCompose && (
        <div
          className="modal-backdrop"
          onClick={() => setShowCompose(false)}
        >

          <div
            className="compose-modal"
            onClick={e => e.stopPropagation()}
          >

            <div className="modal-head">

              <button
                className="icon-button"
                onClick={() => setShowCompose(false)}
              >
                <X size={20} />
              </button>

              <b>New post</b>

            </div>

            <div className="modal-compose">

              <span className="avatar own">A</span>

              <textarea
                autoFocus
                maxLength={280}
                value={draft}
                onChange={e => setDraft(e.target.value)}
                placeholder="What is happening?!"
              />

            </div>

            <div className="modal-bottom">

              <span>{draft.length}/280</span>

              <button
                className="small-post"
                disabled={!draft.trim()}
                onClick={publish}
              >
                Post
              </button>

            </div>

          </div>

        </div>
      )}

      {notice && (
        <div className="toast">
          <Check size={17} />
          {notice}
        </div>
      )}

      <button
        className="floating-compose"
        onClick={() => setShowCompose(true)}
      >
        <Plus size={25} />
      </button>

    </div>
  );
}

export default App;
