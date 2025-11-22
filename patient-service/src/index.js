const express = require('express');
    const app = express();
    const port = process.env.PORT || 3000;
    
    app.use(express.json());

    function generatePatients(count) {
      const conditions = ['Healthy', 'Hypertension', 'Diabetes', 'Asthma', 'Arthritis'];
      let patients = [];

      for (let i = 1; i <= count; i++) {
        const age = Math.floor(Math.random() * 60) + 20; // Age between 20 and 80
        const condition = conditions[Math.floor(Math.random() * conditions.length)];
        // A simple way to get unique names, e.g., 'Patient_1', 'Patient_2'
        const name = `Patient_${i}`; 

        patients.push({
          id: i.toString(),
          name: name,
          age: age,
          condition: condition
        });
      }

      return patients;
    }

    // Generate 50 patients
    let patients = generatePatients(50);
    
    // In-memory data store (replace with a database in a real application)
    // let patients = [
    //   { id: '1', name: 'John Doe', age: 30, condition: 'Healthy' },
    //   { id: '2', name: 'Jane Smith', age: 45, condition: 'Hypertension' },
    //   { id: '3', name: 'Jane Dammala', age: 70, condition: 'Hypersdfstension' }
    // ];
    
    app.get('/health', (req, res) => {
      res.status(200).json({ status: 'OK', service: 'Patient Service' });
    });
    
    app.get('/patients', (req, res) => {
      res.json({ 
        message: 'Patients retrieved successfully',
        count: patients.length,
        patients: patients 
      });
    });
    
    app.get('/patients/:id', (req, res) => {
      const patient = patients.find(p => p.id === req.params.id);
      if (patient) {
        res.json({ 
          message: 'Patient found',
          patient: patient 
        });
      } else {
        res.status(404).json({ error: 'Patient not found' });
      }
    });
    
    app.post('/patients', (req, res) => {
      try {
        const { name, age, condition } = req.body;
        if (!name || !age) {
          return res.status(400).json({ error: 'Name and age are required' });
        }
        const newPatient = {
          id: (patients.length + 1).toString(),
          name,
          age,
          condition: condition || 'Not specified'
        };
        patients.push(newPatient);
        res.status(201).json({ 
          message: 'Patient added successfully',
          patient: newPatient 
        });
      } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
      }
    });
    
    app.listen(port, '0.0.0.0', () => {
      console.log(`Patient service listening at http://0.0.0.0:${port}`);
    });