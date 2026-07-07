exports.getHome = (req, res) => {
  res.json({
    message: 'Welcome to AttendMe backend API',
    status: 'success'
  });
};
