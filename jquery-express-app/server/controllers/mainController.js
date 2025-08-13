class MainController {
  constructor() {
    // Initialize controller
  }

  // Example method to get data
  getData(req, res) {
    return res.json({
      success: true,
      message: 'API is working!',
      data: {
        items: ['item1', 'item2', 'item3']
      }
    });
  }

  // Example method to create data
  createData(req, res) {
    const { name } = req.body;
    
    // Here you would typically save to a database
    return res.json({
      success: true,
      message: `Created item: ${name}`,
    });
  }
}

module.exports = MainController;