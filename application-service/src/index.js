const express = require('express');
const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

function generateAppointments(count) {
  const doctors = ['Dr. Smith', 'Dr. Johnson', 'Dr. Williams', 'Dr. Brown', 'Dr. Jones', 'Dr. Dammala', 'Dr. Dinesh', 'Dr. Rao', 'Dr. Kaur', 'Dr. Sharma'];
  let appointments = [];
  let startDate = new Date();

  for (let i = 1; i <= count; i++) {
    // Increment date for each appointment
    startDate.setDate(startDate.getDate() + 1); 
    const dateStr = startDate.toISOString().split('T')[0];
    // Generate a random time between 9:00 and 17:00
    const timeHour = Math.floor(Math.random() * 8) + 9; 
    const timeMinute = Math.random() < 0.5 ? '00' : '30';
    const timeStr = `${timeHour}:${timeMinute}`;

    const doctor = doctors[Math.floor(Math.random() * doctors.length)];

    appointments.push({
      id: i.toString(),
      patientId: Math.ceil(Math.random() * 50).toString(), // Assign to a random patient ID (assuming up to 50 patients)
      date: dateStr,
      time: timeStr,
      doctor: doctor
    });
  }

  return appointments;
}

// Generate 50 appointments
let appointments = generateAppointments(50);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'Appointment Service' });
});

app.get('/appointments', (req, res) => {
  res.json({
    message: 'Appointments retrieved successfully',
    count: appointments.length,
    appointments: appointments
  });
});

app.get('/appointments/:id', (req, res) => {
  const appointment = appointments.find(a => a.id === req.params.id);
  if (appointment) {
    res.json({
      message: 'Appointment found',
      appointment: appointment
    });
  } else {
    res.status(404).json({ error: 'Appointment not found' });
  }
});

app.post('/appointments', (req, res) => {
  try {
    const { patientId, date, time, doctor } = req.body;
    if (!patientId || !date || !time || !doctor) {
      return res.status(400).json({ error: 'Patient ID, date, time, and doctor are required' });
    }
    const newAppointment = {
      id: (appointments.length + 1).toString(),
      patientId,
      date,
      time,
      doctor
    };
    appointments.push(newAppointment);
    res.status(201).json({
      message: 'Appointment scheduled successfully',
      appointment: newAppointment
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/appointments/patient/:patientId', (req, res) => {
  try {
    const patientId = req.params.patientId;
    const patientAppointments = appointments.filter(appt => appt.patientId === patientId);
    if (patientAppointments.length > 0) {
      res.json({
        message: `Found ${patientAppointments.length} appointment(s) for patient ${patientId}`,
        appointments: patientAppointments
      });
    } else {
      res.status(404).json({ message: `No appointments found for patient ${patientId}` });
    }
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Appointment service listening at http://0.0.0.0:${port}`);
});
