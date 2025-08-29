import User from "../model/user.model.js";

export const createUser = async (req, res) => {
    const { name, email, password } = req.body;
    if(!name || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    if(password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }

    if(name.length < 3) {
        return res.status(400).json({ message: "Name must be at least 3 characters long" });
    }

    const existingUserbyEmail = await User.findOne({email});

    if(existingUserbyEmail) {
        return res.status(409).json({ message: "Email already in use" });
    }

    const existingUserbyName = await User.findOne({name});

    if(existingUserbyName){
        return res.status(409).json({ message: "Name already in use" });
    }

    const profileImage = `https://api.dicebear.com/6.x/initials/svg?seed=${name}`;

    const user = new User({ name, email, password, profileImage });
    await user.save();

    const token = await user.generateAuthToken();
    user.password = undefined;

    res.status(201).json({ message: "User created successfully", user, token, createdAt: user.createdAt });
    
};


export const loginUser = async (req,res)=>{
  try {
    const {email,password} = req.body;
    if(!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = await user.generateAuthToken();
    user.password = undefined;

    res.status(200).json({ message: "Login successful", user, token });
  } catch (error) {
    console.log(error);
    throw new Error("Login failed");
  }
}



export const profile = async(req,res)=>{
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ user });
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Profile retrieval failed"})
    }
}


