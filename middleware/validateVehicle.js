const validateVehicle = (req, res, next) => {
    if (!req.body.licensePlate) {
        return res.status(400).json({
            message: 'License plate is required'
        });
    }

    next();
};

module.exports = validateVehicle;