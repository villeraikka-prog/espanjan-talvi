-- Complete UTC days since rollout. Counts are independent, not linked to visitors.
WITH totals AS (
 SELECT page,
 sum(CASE WHEN placement='stage-offer' THEN hits ELSE 0 END) AS offer_visible,
 sum(CASE WHEN placement='stage-preferences' THEN hits ELSE 0 END) AS preferences,
 sum(CASE WHEN placement='stage-area' THEN hits ELSE 0 END) AS area,
 sum(CASE WHEN placement='stage-calculator' THEN hits ELSE 0 END) AS calculator,
 sum(CASE WHEN placement='stage-prices' THEN hits ELSE 0 END) AS to_stay,
 sum(CASE WHEN placement='stage-stay' THEN hits ELSE 0 END) AS stay_visible,
 sum(CASE WHEN partner IN ('Expedia','Interhome') THEN hits ELSE 0 END) AS stay_opens,
 sum(CASE WHEN partner!='internal' THEN hits ELSE 0 END) AS partner_opens
 FROM link_events WHERE day>=max('2026-12-31', date('now','-28 days')) AND day<date('now')
 GROUP BY page
)
SELECT *,round(100.0*stay_opens/nullif(stay_visible,0),1) AS stay_opens_per_100
FROM totals ORDER BY partner_opens DESC,offer_visible DESC;
