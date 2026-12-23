-- Where the funnel leaks — SQL appendix (aggregate only, no student-level data)
-- Skillzversity LMS database, table prefix wp8o_. Run read-only.
-- Progress definition: lessons completed in wp8o_sv_progress, never migration flags.

-- 1. Headline counts
SELECT COUNT(*) AS accounts FROM wp8o_users;
SELECT COUNT(DISTINCT user_id) AS enrolled_students, COUNT(*) AS enrolments
FROM wp8o_sv_enrollments;
SELECT status, COUNT(*) AS enrolments, COUNT(DISTINCT user_id) AS students
FROM wp8o_sv_enrollments GROUP BY status;
SELECT COUNT(*) AS certificates, COUNT(DISTINCT user_id) AS students
FROM wp8o_sv_certificates;

-- 2. Learning funnel per flagship course (never-started = 0 completed lessons)
SELECT e.course_id, COUNT(*) AS enrolled,
  SUM(CASE WHEN p.lessons IS NULL OR p.lessons = 0 THEN 1 ELSE 0 END) AS never_started,
  SUM(e.status = 'completed') AS completed
FROM wp8o_sv_enrollments e
LEFT JOIN (
  SELECT user_id, course_id, COUNT(*) AS lessons
  FROM wp8o_sv_progress
  WHERE item_type = 'lesson' AND status = 'completed'
  GROUP BY user_id, course_id
) p ON p.user_id = e.user_id AND p.course_id = e.course_id
WHERE e.course_id IN (10714, 10824, 10901)  -- Excel, Power BI, MySQL
GROUP BY e.course_id;

-- 3. Student segments (reconciles: never + stalled + completers = enrolled students)
SELECT
  SUM(lessons = 0) AS never_started,
  SUM(lessons > 0 AND completed_courses = 0) AS started_not_completed,
  SUM(completed_courses > 0) AS completers,
  COUNT(*) AS enrolled_students
FROM (
  SELECT e.user_id, COALESCE(SUM(p.lessons), 0) AS lessons,
         SUM(e.status = 'completed') AS completed_courses
  FROM wp8o_sv_enrollments e
  LEFT JOIN (
    SELECT user_id, course_id, COUNT(*) AS lessons
    FROM wp8o_sv_progress
    WHERE item_type = 'lesson' AND status = 'completed'
    GROUP BY user_id, course_id
  ) p ON p.user_id = e.user_id AND p.course_id = e.course_id
  GROUP BY e.user_id
) s;

-- 4. Dormancy among starters
SELECT SUM(last_lesson < NOW() - INTERVAL 180 DAY) AS dormant_180,
       SUM(last_lesson >= NOW() - INTERVAL 30 DAY) AS active_30,
       COUNT(*) AS starters
FROM (
  SELECT p.user_id, MAX(p.completed_at) AS last_lesson
  FROM wp8o_sv_progress p
  JOIN (SELECT DISTINCT user_id FROM wp8o_sv_enrollments) e ON e.user_id = p.user_id
  WHERE p.item_type = 'lesson' AND p.status = 'completed' GROUP BY p.user_id
) t;  -- enrolled starters only: 184 starters, 162 dormant 180+ days

-- 5. Acquisition: sessions by day + attribution coverage (server clock UTC)
SELECT DATE(first_seen) AS day, COUNT(*) AS sessions,
       COUNT(DISTINCT visitor_id) AS visitors,
       SUM(utm_source <> '') AS sessions_with_utm
FROM wp8o_sv_analytics_sessions
WHERE first_seen >= '2026-12-19' GROUP BY day;

-- 6. Tool page views, guest tries, sign-ups
SELECT DATE(created_at) AS day, COUNT(*) AS tool_views
FROM wp8o_sv_analytics_events
WHERE event_type = 'pageview' AND page_url LIKE '%resume-builder%'
  AND created_at >= '2026-12-19' GROUP BY day;
SELECT COUNT(*) AS guest_tries FROM wp8o_sv_resume_translations WHERE user_id = 0;
SELECT COUNT(*) AS signups_dec19_22 FROM wp8o_users
WHERE user_registered >= '2026-12-19' AND user_registered < '2026-12-23';
