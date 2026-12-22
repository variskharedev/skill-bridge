import skills from "../data/skills.js";

export const getSkills = (req, res) => {

    const teach = req.query.teach;

    let result = skills;

    if (typeof teach === "string") {
        result = skills.filter(skill =>
            skill.teach.toLowerCase().includes(
                teach.toLowerCase()
            )
        );
    }

    res.status(200).json({
        success: true,
        data: result
    });
};

export const getSkillById = (req, res) => {

    const id = Number(req.params.id);

    const skill = skills.find(s => s.id === id);

    if (!skill) {
        return res.status(404).json({
            success: false,
            message: "Skill not found"
        });
    }

    res.status(200).json({
        success: true,
        data: skill
    });
};