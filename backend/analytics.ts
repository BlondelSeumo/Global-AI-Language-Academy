import type {Express} from 'express';
import {pool} from './db';
import {auth,admin} from './routes';
export function analyticsRoutes(app:Express){
app.get('/api/admin/analytics',auth,admin,async(_req,res)=>{
 const c=await pool.connect();try{await c.query('BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY');
 const summary=(await c.query(`SELECT count(*)::int AS students,count(*) FILTER(WHERE active)::int AS active,count(*) FILTER(WHERE created_at>=now()-interval '30 days')::int AS new_students FROM users WHERE role='student'`)).rows[0];
 const learning=(await c.query(`WITH completions AS (SELECT DISTINCT p.user_id,l.id,l.language,l.level FROM student_profiles p JOIN users u ON u.id=p.user_id AND u.role='student' CROSS JOIN LATERAL jsonb_array_elements_text(CASE WHEN jsonb_typeof(p.profile->'completed')='array' THEN p.profile->'completed' ELSE '[]'::jsonb END) x(id) JOIN lessons l ON l.id=x.id) SELECT g.code AS language,v.code AS level,(SELECT count(*)::int FROM lessons l WHERE l.language=g.code AND l.level=v.code AND l.status='published') AS published,count(c.id)::int AS completed,count(DISTINCT c.user_id)::int AS learners FROM languages g CROSS JOIN levels v LEFT JOIN completions c ON c.language=g.code AND c.level=v.code GROUP BY g.code,v.code,v.position ORDER BY g.code,v.position`)).rows;
 const exams=(await c.query(`SELECT a.language,a.level,count(t.id)::int AS attempts,count(t.id) FILTER(WHERE t.submitted_at IS NOT NULL)::int AS submitted,count(t.id) FILTER(WHERE t.submitted_at IS NOT NULL AND t.passed)::int AS passed,round(avg(t.score) FILTER(WHERE t.submitted_at IS NOT NULL),1)::float AS average_score FROM assessments a LEFT JOIN (assessment_attempts t JOIN users u ON u.id=t.user_id AND u.role='student') ON t.assessment_id=a.id GROUP BY a.language,a.level ORDER BY a.language,a.level`)).rows;
 const tutor=(await c.query(`SELECT target AS language,level,mode,count(*) FILTER(WHERE m.role='user')::int AS messages,count(DISTINCT m.user_id)::int AS learners FROM tutor_messages m JOIN users u ON u.id=m.user_id AND u.role='student' GROUP BY target,level,mode ORDER BY target,level,mode`)).rows;
 await c.query('COMMIT');res.json({summary,learning,exams,tutor,generatedAt:new Date().toISOString()});}catch(e){await c.query('ROLLBACK');throw e}finally{c.release()}
});
}
