(async () => {
  try {
    const resp = await fetch('http://localhost:8000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        email: 'testuser123@example.com',
        password: 'secret123',
        role: 'admin',
        department: 'CS'
      })
    });
    console.log('STATUS', resp.status);
    const data = await resp.text();
    console.log(data);
  } catch (err) {
    console.error('ERR', err);
  }
})();
