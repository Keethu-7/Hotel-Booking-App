import React, { useState } from 'react'
import Navbar from './Navbar'

const BookingForm = () => {
  const [imageUrl, setImageUrl] = useState('')

  return (
    <div>
        <Navbar/>
        <div className="container mt-3">
            
            <h1>New Booking</h1>
            <div className="row">
                <div className="col col-12 col-sm-12">
                    <div className="row g-3">
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Guest Full Name:</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Email:</label>
                            <input type="email" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Password:</label>
                            <input type="password" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Confirm Password:</label>
                            <input type="password" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Phone Number:</label>
                            <input type="tel" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Gender:</label>
                            <select className="form-control">
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Room Type:</label>
                            <select className="form-control">
                                <option value="Single">Single</option>
                                <option value="Double">Double</option>
                                <option value="Deluxe">Deluxe</option>
                                <option value="Suite">Suite</option>
                            </select>
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Meal Plan:</label>
                            <select className="form-control">
                                <option value="Room Only">Room Only</option>
                                <option value="Breakfast Included">Breakfast Included</option>
                                <option value="Full Board">Full Board</option>
                                <option value="Half Board">Half Board</option>
                            </select>
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Country:</label>
                            <select className="form-control">
                                <option value="India">India</option>
                                <option value="USA">USA</option>
                                <option value="UK">UK</option>
                                <option value="Canada">Canada</option>
                            </select>
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Check-in Date:</label>
                            <input type="date" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Check-out Date:</label>
                            <input type="date" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">No. of Guests:</label>
                            <input type="number" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">No. of Rooms:</label>
                            <input type="number" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Payment Method:</label>
                            <select className="form-control">
                                <option value="Credit Card">Credit Card</option>
                                <option value="Debit Card">Debit Card</option>
                                <option value="UPI">UPI</option>
                                <option value="Cash on Arrival">Cash on Arrival</option>
                            </select>
                        </div>
                        <div className="col col-12 col-sm-6 col-md-8 col-lg-6">
                <label htmlFor="roomImageUrl" className="form-label">Room Image URL:</label>
                <input
                    id="roomImageUrl"
                    type="url"
                    className="form-control"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                />
                {imageUrl && (
                    <div style={{ marginTop: '0.75rem' }}>
                    <img
                        src={imageUrl}
                        alt="Room preview"
                        style={{ width: '100%', maxHeight: '220px', objectFit: 'cover' }}
                        onError={(e) => { e.currentTarget.style.display = 'none' }}
                    />
                    </div>
                )}
                </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Special Requests:</label>
                            <textarea className="form-control" rows="3"></textarea>
                        </div>
                        
                        <div className="col col-12 col-sm-12">
                            <button className="btn btn-success">Submit</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default BookingForm