import './App.css'
import {Routes, Route} from 'react-router-dom'
import Login from './Auth/Login'
import Register from './Auth/Register'
import Home from './User/Home'
import Jobs from './User/Jobs'
import Comapnaies from './User/Companies'
import Salary from './User/SalaryGuide'
import Resources from './User/Resources'


import AdminDashboard from './Admin/AdminDashboard'
import AdminJobListing from './Admin/AdminJobListing'
import AdminUsers from './Admin/AdminUsers'
import AdminCompanies from './Admin/AdminCompanies'
import AdminApplications from './Admin/AdminApplications'
import AdmijnSettings from './Admin/AdminSettings'
import AdminAnalytics from './Admin/AdminAnalytics'


import RecruiterDashboard from './Recruiter/RecruiterDashboard'
import RecruiterApplications from './Recruiter/RecruiterApplications'
import RecruiterJobs from './Recruiter/RecruiterJobs'
import RecruiterSettings from './Recruiter/RecruiterSettings'
import RecruiterInterviews from './Recruiter/RecruiterInterviews'
import RecruiterMessages from './Recruiter/RecruiterMessages'
import RecruiterCandidates from './Recruiter/RecruiterCandidates'
function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Login />} />
      <Route path='/register' element={<Register />} />


      <Route path='/home' element={<Home />} />
      <Route path='/jobs' element={<Jobs />} />
      <Route path='/companies' element={<Comapnaies />} />
      <Route path='/salary' element={<Salary />} />
      <Route path='/resources' element={<Resources />} />

      <Route path='/admin' element={<AdminDashboard />} />
      <Route path='/admin/jobs' element={<AdminJobListing />} />
      <Route path='/admin/users' element={<AdminUsers />} />
      <Route path='/admin/companies' element={<AdminCompanies />} />
      <Route path='/admin/applications' element={<AdminApplications />} />
      <Route path='/admin/settings' element={<AdmijnSettings />} />
      <Route path='/admin/analytics' element={<AdminAnalytics />} />


      <Route path='/recruiter' element={<RecruiterDashboard />} />
      <Route path='/recruiter/applications' element={<RecruiterApplications />} />
      <Route path='/recruiter/jobs' element={<RecruiterJobs />} />
      <Route path='/recruiter/settings' element={<RecruiterSettings />} />
      <Route path='/recruiter/interviews' element={<RecruiterInterviews />} />
      <Route path='/recruiter/messages' element={<RecruiterMessages />} />
      <Route path='/recruiter/candidates' element={<RecruiterCandidates />} />

    </Routes>
    </>
    )
  }

export default App

