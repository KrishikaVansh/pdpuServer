export const getAuthStatus = (req, res) => {
    
    res.status(200).json({ message: "Success: You have access to the Auth service." });
};