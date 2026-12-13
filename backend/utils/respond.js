// createEvent T1
export const fail = (res, code, message) => res.status(code).json({ success: false, message });

// export const handleError = (res, err) => {
//     if (err.code === 11000) return fail(res, 409, "Event code already exists"); // createEvent T3
//     if (err.name === "ValidationError") return fail(res, 400, "Custom text");      // createEvent T4
//     if (err.name === "CastError") return fail(res, 400, "Invalid id or value");  // getEventById T4
//     return fail(res, 500, "Server error");                                       // createEvent T5
// };

