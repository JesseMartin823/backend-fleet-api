const validateVehicle = (req, res, next) => {
    const { make, model, year, licensePlate } = req.body;

    if (!make || !model || !year || !licensePlate) {
        return res.status(400).json({
            message: 'Make, model, year, and license plate are required'
        });
    }

    next();
};

module.exports = validateVehicle;