import { Link } from '@tanstack/react-router';
import { ArrowRight, Building2, CalendarDays, ClipboardList, Database, FileText, MessageCircle, PhoneCall, Users, Workflow, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { IntegrationArt } from '@/components/IntegrationArt';
import { leadIntegrations } from '@/lib/catalogue';


const groups=[
 {title:'Property Enquiry Sources',slugs:['99acres','magicbricks','housing-com','square-yards']},
 {title:'Lead Generation',slugs:['facebook-lead-ads','google-forms','jotform','typeform','contact-form-7','webhook']},
 {title:'CRM & Lead Management',slugs:['zoho-crm','hubspot-crm']},
 {title:'Communication & Data Capture',slugs:['call-history-connect','contact-book','ocr-app']},
];
const benefits=[['Centralized Property Enquiries',Building2],['Faster Lead Assignment',Zap],['Organized Buyer & Seller Information',Users],['Automated Follow-Up Workflows',Workflow],['Appointment & Site Visit Scheduling',CalendarDays],['Better Lead Tracking',ClipboardList],['CRM-Based Lead Management',Database],['Reduced Manual Data Entry',FileText]] as const;

export function RealEstateIntegrations(){return <>
 
 <section className="section real-estate-integrations"><div className="shell"><span className="eyebrow">REAL ESTATE LEAD MANAGEMENT INTEGRATIONS</span><h2 className="standalone-heading">Turn Property Enquiries into Organized Leads</h2><p className="real-estate-intro">Bring property enquiries from lead forms, websites, CRM platforms, and communication channels into a connected workflow. Help your real estate team organize prospects, manage follow-ups, and streamline property enquiry management.</p>{groups.map(group=><div className="real-estate-group" key={group.title}><h3>{group.title}</h3><div className="real-estate-integration-grid">{group.slugs.map(slug=>{const item=leadIntegrations.find(entry=>entry.slug===slug);if(!item)return null;return <article key={slug} className="real-estate-integration-item"><IntegrationArt item={item} compact/><div><h4>{item.name}</h4><Button asChild variant="outlinePremium" size="sm"><Link to="/integrations/$slug" params={{slug:item.slug}}>View Details <ArrowRight/></Link></Button></div></article>})}</div></div>)}</div></section>
 <section className="section real-estate-workflow"><div className="shell"><span className="eyebrow">A CONNECTED JOURNEY</span><h2 className="standalone-heading">From first enquiry to the next conversation.</h2><p className="real-estate-intro">An example of how a tailored workflow could move information between your tools. Availability depends on the connections configured for your business.</p><div className="workflow-rail"><div className="workflow-stage"><span><FileText/></span><small>01 / CAPTURE</small><strong>Facebook Lead Ads<br/>Website Forms<br/>Webhook</strong></div><ArrowRight className="workflow-arrow"/><div className="workflow-stage workflow-core"><span><Workflow/></span><small>02 / ORGANIZE</small><strong>Next Autotech<br/>Automation Hub</strong></div><ArrowRight className="workflow-arrow"/><div className="workflow-stage"><span><Database/></span><small>03 / MANAGE</small><strong>CRM Lead<br/>Management</strong></div><ArrowRight className="workflow-arrow"/><div className="workflow-stage"><span><MessageCircle/></span><small>04 / FOLLOW UP</small><strong>WhatsApp Follow-Up<br/>Team Assignment<br/>Appointment Booking</strong></div></div><div className="workflow-lead"><PhoneCall size={18}/><span>Property enquiry</span><ArrowRight size={16}/><span>Sales team</span></div></div></section>
 <section className="section real-estate-benefits"><div className="shell"><span className="eyebrow">POSSIBLE OUTCOMES</span><h2 className="standalone-heading">A clearer path for every prospect.</h2><div className="real-benefit-grid">{benefits.map(([label,Icon])=><article key={label}><Icon size={25}/><h3>{label}</h3></article>)}</div></div></section>
 </>}



