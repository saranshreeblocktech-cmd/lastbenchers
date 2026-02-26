import './Dashboard.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'


function Drashbroad() {
    const [showModal, setShowModal] = useState(false)
    const [showRentModal, setShowRentModal] = useState(false)
const [selectedDuration, setSelectedDuration] = useState('')
const [paymentMethod, setPaymentMethod] = useState('')

const [selectedVideo, setSelectedVideo] = useState(null)
const navigate = useNavigate()

  const [videos] = useState([
 
    {
      id: 1,
      title: 'Learn React Basics',
      description: 'Complete guide to React fundamentals',
      url: 'https://www.youtube.com/embed/ysz5S6PUM-U',
      thumbnail: 'https://via.placeholder.com/300x200?text=React+Basics',
       duration: '3h 10m'
    },
    {
      id: 2,
      title: 'JavaScript Advanced',
      description: 'Master advanced JavaScript concepts',
      url: 'https://www.youtube.com/embed/jS4aFq5-91M',
      thumbnail: 'https://via.placeholder.com/300x200?text=JavaScript',
       duration: '1h 10m'
    },
    {
      id: 3,
      title: 'CSS Tips and Tricks',
      description: 'Modern CSS techniques and best practices',
      url: 'https://www.youtube.com/embed/u044iM4c4e8',
      thumbnail: 'https://via.placeholder.com/300x200?text=CSS+Tips',
       duration: '4h 00m'
    },
    {
      id: 4,
      title: 'Web Development Roadmap',
      description: 'Complete roadmap for web developers',
      url: 'https://www.youtube.com/embed/VfGW0Qy2PR0',
      thumbnail: 'https://via.placeholder.com/300x200?text=Roadmap',
       duration: '5h 40m'
    },
    {
      id: 5,
      title: 'Learn React Basics',
      description: 'Complete guide to React fundamentals',
      url: 'https://www.youtube.com/embed/ysz5S6PUM-U',
      thumbnail: 'https://via.placeholder.com/300x200?text=React+Basics',
       duration: '3h 10m'
    },
    {
      id: 6,
      title: 'JavaScript Advanced',
      description: 'Master advanced JavaScript concepts',
      url: 'https://www.youtube.com/embed/jS4aFq5-91M',
      thumbnail: 'https://via.placeholder.com/300x200?text=JavaScript',
       duration: '1h 10m'
    },
    {
      id: 7,
      title: 'CSS Tips and Tricks',
      description: 'Modern CSS techniques and best practices',
      url: 'https://www.youtube.com/embed/u044iM4c4e8',
      thumbnail: 'https://via.placeholder.com/300x200?text=CSS+Tips',
       duration: '4h 00m'
    },
    {
      id: 8,
      title: 'Web Development Roadmap',
      description: 'Complete roadmap for web developers',
      url: 'https://www.youtube.com/embed/VfGW0Qy2PR0',
      thumbnail: 'https://via.placeholder.com/300x200?text=Roadmap',
       duration: '5h 40m'
    },
    {
      id: 9,
      title: 'Learn React Basics',
      description: 'Complete guide to React fundamentals',
      url: 'https://www.youtube.com/embed/ysz5S6PUM-U',
      thumbnail: 'https://via.placeholder.com/300x200?text=React+Basics',
       duration: '3h 10m'
    },
    {
      id: 10,
      title: 'JavaScript Advanced',
      description: 'Master advanced JavaScript concepts',
      url: 'https://www.youtube.com/embed/jS4aFq5-91M',
      thumbnail: 'https://via.placeholder.com/300x200?text=JavaScript',
       duration: '1h 10m'
    },
    {
      id: 11,
      title: 'CSS Tips and Tricks',
      description: 'Modern CSS techniques and best practices',
      url: 'https://www.youtube.com/embed/u044iM4c4e8',
      thumbnail: 'https://via.placeholder.com/300x200?text=CSS+Tips',
       duration: '4h 00m'
    },
    {
      id: 12,
      title: 'Web Development Roadmap',
      description: 'Complete roadmap for web developers',
      url: 'https://www.youtube.com/embed/VfGW0Qy2PR0',
      thumbnail: 'https://via.placeholder.com/300x200?text=Roadmap',
       duration: '5h 40m'
    },
    {
      id: 13,
      title: 'Learn React Basics',
      description: 'Complete guide to React fundamentals',
      url: 'https://www.youtube.com/embed/ysz5S6PUM-U',
      thumbnail: 'https://via.placeholder.com/300x200?text=React+Basics',
       duration: '3h 10m'
    },
    {
      id: 14,
      title: 'JavaScript Advanced',
      description: 'Master advanced JavaScript concepts',
      url: 'https://www.youtube.com/embed/jS4aFq5-91M',
      thumbnail: 'https://via.placeholder.com/300x200?text=JavaScript',
       duration: '1h 10m'
    },
    {
      id: 15,
      title: 'CSS Tips and Tricks',
      description: 'Modern CSS techniques and best practices',
      url: 'https://www.youtube.com/embed/u044iM4c4e8',
      thumbnail: 'https://via.placeholder.com/300x200?text=CSS+Tips',
       duration: '4h 00m'
    },
    {
      id: 16,
      title: 'Web Development Roadmap',
      description: 'Complete roadmap for web developers',
      url: 'https://www.youtube.com/embed/VfGW0Qy2PR0',
      thumbnail: 'https://via.placeholder.com/300x200?text=Roadmap',
       duration: '5h 40m'
    },
    {
      id: 17,
      title: 'Learn React Basics',
      description: 'Complete guide to React fundamentals',
      url: 'https://www.youtube.com/embed/ysz5S6PUM-U',
      thumbnail: 'https://via.placeholder.com/300x200?text=React+Basics',
       duration: '3h 10m'
    },
    {
      id: 18,
      title: 'JavaScript Advanced',
      description: 'Master advanced JavaScript concepts',
      url: 'https://www.youtube.com/embed/jS4aFq5-91M',
      thumbnail: 'https://via.placeholder.com/300x200?text=JavaScript',
       duration: '1h 10m'
    },
    {
      id: 19,
      title: 'CSS Tips and Tricks',
      description: 'Modern CSS techniques and best practices',
      url: 'https://www.youtube.com/embed/u044iM4c4e8',
      thumbnail: 'https://via.placeholder.com/300x200?text=CSS+Tips',
       duration: '4h 00m'
    },
    {
      id: 20,
      title: 'Web Development Roadmap',
      description: 'Complete roadmap for web developers',
      url: 'https://www.youtube.com/embed/VfGW0Qy2PR0',
      thumbnail: 'https://via.placeholder.com/300x200?text=Roadmap',
       duration: '5h 40m'
    },
    {
      id: 21,
      title: 'Learn React Basics',
      description: 'Complete guide to React fundamentals',
      url: 'https://www.youtube.com/embed/ysz5S6PUM-U',
      thumbnail: 'https://via.placeholder.com/300x200?text=React+Basics',
       duration: '3h 10m'
    },
    {
      id: 22,
      title: 'JavaScript Advanced',
      description: 'Master advanced JavaScript concepts',
      url: 'https://www.youtube.com/embed/jS4aFq5-91M',
      thumbnail: 'https://via.placeholder.com/300x200?text=JavaScript',
       duration: '1h 10m'
    },
    {
      id: 23,
      title: 'CSS Tips and Tricks',
      description: 'Modern CSS techniques and best practices',
      url: 'https://www.youtube.com/embed/u044iM4c4e8',
      thumbnail: 'https://via.placeholder.com/300x200?text=CSS+Tips',
       duration: '4h 00m'
    },
    {
      id: 24,
      title: 'Web Development Roadmap',
      description: 'Complete roadmap for web developers',
      url: 'https://www.youtube.com/embed/VfGW0Qy2PR0',
      thumbnail: 'https://via.placeholder.com/300x200?text=Roadmap',
       duration: '5h 40m'
    }
    
  ])

    return (
    <div className="drashbroad-container p-5">
      <h1 className="mb-5" style={{textAlign:'center', color:'white'}}> Video Library</h1>

      <div className="row">
        {videos.map((video) => (
          <div key={video.id} className="col-sm-12 col-md-6 col-lg-4 mb-4">
            <div className="card h-100" style={{backgroundColor: 'transparent' , color:'white'}} >
              <img src={video.thumbnail} className="card-img-top" alt={video.title} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{video.title}</h5>
                <p className="card-text">{video.description}</p>

                <div className="mt-auto">
                  <button
                    className="btn btn-primary"
                    onClick={() => window.open(video.url, '_blank')}
                  >
                    Watch Video
                  </button>

                  <button
                    className="btn btn-secondary ms-2"
                    onClick={() => {
                      setSelectedVideo(video)
                      setShowModal(true)
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {showModal && selectedVideo && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">{selectedVideo.title}</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <div className="modal-body">
                <div className="ratio ratio-16x9 mb-3">
                  <iframe
                    src={selectedVideo.url}
                    title={selectedVideo.title}
                    allowFullScreen
                  ></iframe>
                </div>

                <p><strong>Description:</strong> {selectedVideo.description}</p>
                <p><strong>Duration:</strong> {selectedVideo.duration}</p>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
                <button
  className="btn btn-success"
  onClick={() =>
    navigate('/rent', { state: { video: selectedVideo } })
  }
>
  Rent
</button>


              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Drashbroad