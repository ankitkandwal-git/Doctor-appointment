import {Component} from 'react'

import {v4 as uuidv4} from 'uuid'

import AppointmentItem from '../AppointmentItem'

import './index.css'


class Appointment extends Component{
    state = {
        titleInput : '',
        dateInput : '',
        isRated : false,
        appointmentLists : []
    }
    toggleIsRated = id =>{
        this.setState(prevState => ({
            appointmentLists: prevState.appointmentLists.map(eachAppointment =>{
                if(eachAppointment.id === id){
                    return {...eachAppointment , isRated : !eachAppointment.isRated}
                }
                return eachAppointment
            })
        }))
    }

    onChangeTitleInput = event =>{
        this.setState({titleInput:event.target.value})
    }

    onChangeDateInput = event =>{
        this.setState({dateInput:event.target.value})
    }

    onAddAppointment = event =>{
        event.preventDefault()
        const {titleInput,dateInput} = this.state
        const newAppointment = {
            id : uuidv4,
            titleInput,
            dateInput,
            isRated:false
        }
        this.setState(prevState=>({
            appointmentLists : [...prevState.appointmentLists,newAppointment],
            titleInput:'',
            dateInput:''
        }))
    }

    getFilteredAppointments = () =>{
        const {appointmentLists,isRated} = this.state 
        if(isRated){
            return appointmentLists.filter(eachAppointment => eachAppointment.isRated ===true)
        }
        return appointmentLists
    }
    onFilter = () => {
    const {isRated} = this.state

    this.setState({
      isRated: !isRated,
    })
  }
    render(){
        const {titleInput,dateInput,isRated} = this.state
        const filteredAppointments = this.getFilteredAppointments()
        const filterClassName = isRated ? 'filter-filled' : 'filter-empty'

        return(
            <div className="app-container">
                <div className="responsive-container">
                   <div className="appointment-container">
                      <div className="add-appointment-container">
                          <form className="form-container" onSubmit={this.onAddAppointment}>
                              <h1 className="heading"> Doctor's Appointment</h1>
                              <label className="label" htmlFor="">TITLE</label>
                               <input type="text" className="input" placeholder="Title" value={titleInput} 
                                onChange={this.onChangeTitleInput}
                               />
                               <label className="label" htmlFor="">DATE</label>
                               <input type="date" className="input" value={dateInput} 
                                 onChange={this.onChangeDateInput}/>
                               <button type="submit" className="add-button">Add</button>
                          </form>
                           <img
                                src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
                                alt="appointments"
                                className="appointments-img"
                            />
                      </div>
                      <hr className="horizontal-line"/>
                      <div className="appointment-card">
                         <h1 className="appointment-heading">Appointments</h1>
                    <button
                        type="button"
                        className={`filter-style ${filterClassName}`}
                        onClick={this.onFilter}
                    >
                        Starred
                    </button>
                      </div>
                      <ul className="appointment-list">
                          {filteredAppointments.map(eachAppointment => (
                            <AppointmentItem key={eachAppointment.id} appointmentDetails={eachAppointment}
                             toggleIsRated ={this.toggleIsRated} />
                          ))}
                      </ul>
                   </div>
                </div>
            </div>
        )
    }
}

export default Appointment