import React, { useState, useEffect } from 'react'
import Navbar from './Navbar'
import axios from 'axios'

const ViewAllProducts = () => {
    const [data, changeData] = useState([])

    useEffect(() => {
        axios.get('http://localhost:5004/api/booking')
            .then((res) => {
                changeData(res.data)
            })
            .catch((err) => {
                console.error('Error fetching bookings:', err)
            })
    }, [])

  return (
    <div>
      <Navbar />
      <div className="container mt-3">
        <div className="row">
          <div className="col col-12 col-sm-12">
            <div className="row g-3">
              { data.map(
                (value,index)=>{
                    return (
                        <div className="col col-12 col-sm-6 col-md-4 col-lg-3 col-xl-3" key={index}>
                            <div className="card">
                            <img
                                src={value.imageUrl}
                                className="card-img-top"
                                alt={`${value.guestName}'s room`}
                                style={{ height: '200px', objectFit: 'cover' }}
                                onError={(e) => {
                                  e.target.src = 'https://via.placeholder.com/300x200?text=No+Image'
                                }}
                            />
                            <div className="card-body">
                                <h5 className="card-title">{value.guestName}</h5>
                                <p className="card-text" style={{ fontSize: '0.95rem' }}>
                                <strong>Room Type:</strong> {value.roomType}<br></br>
                                <strong>Meal Plan:</strong> {value.mealPlan}<br></br>
                                <strong>Check-in:</strong> {value.checkIn}<br></br>
                                <strong>Check-out:</strong> {value.checkOut}<br></br>
                                <strong>Guests:</strong> {value.guests}<br></br>
                                <strong>Rooms:</strong> {value.rooms}<br></br>
                                <strong>Status:</strong> <span className={`badge ms-2 ${
                                    value.status === 'Confirmed' ? 'bg-success' : 
                                    value.status === 'Pending' ? 'bg-warning text-dark' : 
                                    value.status === 'Cancelled' ? 'bg-danger' : 'bg-secondary'
                                }`}>{value.status}</span>
                                </p>
                            </div>
                            </div>
                        </div>
                    )
                }
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewAllProducts