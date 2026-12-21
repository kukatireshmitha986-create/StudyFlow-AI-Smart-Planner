
const StudySession = require("../models/StudySession");

// @desc    Generate personalized study analytics
// @route   GET /api/ai/analytics
// @access  Private
const getStudyAnalytics = async (req, res) => {
  try {
    // Fetch only the authenticated user's study sessions.
    const sessions = await StudySession.find({
      user: req.user._id,
    }).sort({ studyDate: -1, createdAt: -1 });

    // Overall session statistics.
    const totalSessions = sessions.length;

    const completedSessions = sessions.filter(
      (session) => session.status === "Completed"
    );

    const pendingSessions = sessions.filter(
      (session) => session.status === "Pending"
    );

    const completedCount = completedSessions.length;
    const pendingCount = pendingSessions.length;

    const completionRate =
      totalSessions > 0
        ? Number(((completedCount / totalSessions) * 100).toFixed(2))
        : 0;

    const plannedMinutes = sessions.reduce(
      (total, session) => total + Number(session.duration || 0),
      0
    );

    const completedPlannedMinutes = completedSessions.reduce(
      (total, session) => total + Number(session.duration || 0),
      0
    );

    // Subject-wise performance analysis.
    const subjectMap = new Map();

    sessions.forEach((session) => {
      const subject = session.subject;

      if (!subjectMap.has(subject)) {
        subjectMap.set(subject, {
          subject,
          totalSessions: 0,
          completedSessions: 0,
          pendingSessions: 0,
          plannedMinutes: 0,
        });
      }

      const subjectData = subjectMap.get(subject);

      subjectData.totalSessions += 1;
      subjectData.plannedMinutes += Number(session.duration || 0);

      if (session.status === "Completed") {
        subjectData.completedSessions += 1;
      } else {
        subjectData.pendingSessions += 1;
      }
    });

    const subjectAnalytics = Array.from(subjectMap.values()).map(
      (subject) => ({
        ...subject,
        completionRate:
          subject.totalSessions > 0
            ? Number(
                (
                  (subject.completedSessions / subject.totalSessions) *
                  100
                ).toFixed(2)
              )
            : 0,
      })
    );

    // Identify subjects requiring additional attention.
    // Even one pending session with a low completion rate is considered.
    const improvementAreas = subjectAnalytics
      .filter(
        (subject) =>
          subject.pendingSessions > 0 &&
          subject.completionRate < 60
      )
      .sort((a, b) => a.completionRate - b.completionRate);

    // Generate personalized recommendations.
    const recommendations = [];

    if (totalSessions === 0) {
      recommendations.push({
        type: "getting_started",
        title: "Start your learning journey",
        message:
          "Create your first study session to receive personalized study insights.",
      });
    } else {
      if (pendingCount > 0) {
        recommendations.push({
          type: "pending_sessions",
          title: "Review your pending sessions",
          message: `You have ${pendingCount} pending study sessions. Consider scheduling time to complete them.`,
        });
      }

      if (completionRate < 60) {
        recommendations.push({
          type: "consistency",
          title: "Build study consistency",
          message:
            "Try shorter, manageable study sessions and complete them consistently.",
        });
      } else {
        recommendations.push({
          type: "positive_progress",
          title: "Keep up the progress",
          message:
            "Your session completion rate is encouraging. Maintain your current study routine.",
        });
      }

      if (improvementAreas.length > 0) {
        recommendations.push({
          type: "weak_subjects",
          title: "Give more attention to specific subjects",
          message: `Consider prioritizing ${improvementAreas
            .map((subject) => subject.subject)
            .join(", ")}.`,
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: "Study analytics generated successfully.",
      analytics: {
        overview: {
          totalSessions,
          completedSessions: completedCount,
          pendingSessions: pendingCount,
          completionRate,
          plannedMinutes,
          completedPlannedMinutes,
        },
        subjectAnalytics,
        improvementAreas,
        recommendations,
      },
    });
  } catch (error) {
    console.error("AI analytics error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to generate study analytics.",
    });
  }
};

module.exports = { getStudyAnalytics };
