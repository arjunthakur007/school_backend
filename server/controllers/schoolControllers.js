import School from "../models/School.js";
import geolib from "geolib";

//adding school: /api/school/add
export const addSchool = async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;
    if (!name || !address || !latitude || !longitude) {
      return res.json({ success: false, message: "Missing Details" });
    }

    const school = await School.create({ name, address, latitude, longitude });
    res.json({
      success: true,
      school: {
        name: school.name,
        address: school.address,
        latitude: school.latitude,
        longitude: school.longitude,
      },
      message: "School added",
    });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

//getting all school list based on the users distance: /api/school/list
export const schoolList = async (req, res) => {
  try {
    const { latitude, longitude, radius } = req.query;

    // Validation: Check for required query parameters
    if (!latitude || !longitude || !radius) {
      return res.json({
        success: false,
        message: "Missing location or radius details.",
      });
    }

    const schools = await School.find({});

    const userCoords = {
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
    };

    const filteredSchools = schools
      .map((school) => {
        const schoolCoords = {
          latitude: school.latitude,
          longitude: school.longitude,
        };

        const distance = geolib.getDistance(userCoords, schoolCoords);

        return {
          ...school.toObject(),
          distance: distance,
        };
      })
      .filter((school) => school.distance <= parseFloat(radius) * 1000);

    // Sort the filtered list by distance
    filteredSchools.sort((a, b) => a.distance - b.distance);

    res.json({ success: true, schools: filteredSchools });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};
