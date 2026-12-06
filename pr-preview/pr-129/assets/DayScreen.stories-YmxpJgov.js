import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{c as i,i as a,l as o,o as s,r as c,t as l}from"./ConnectionBanner-BiV0GIp5.js";import{a as u,i as d,n as f,o as p,r as m,t as h}from"./TimeChip-dTvBEcCW.js";import{a as g,c as _,i as ee,n as te,r as v,s as ne,t as re}from"./day-BbWcEOLq.js";import{c as ie,d as ae,f as oe,l as se,n as ce,s as le,t as ue,u as y}from"./LogSheet-DxzQRUMZ.js";import{_ as b,b as de,g as x,i as S,p as C,t as w,v as T,x as fe}from"./useLocalCopy-R57oPrSv.js";import{n as pe,t as me}from"./Phone-B6H6MekT.js";import{n as he,t as ge}from"./RefreshedAt-CW0jsk2E.js";import{t as _e}from"./useWeekEntries-nDA9bimU.js";function ve({value:e,activities:t,onChange:n,onDraft:r,disabled:i,error:a}){let o=(0,E.useId)(),[s,c]=(0,E.useState)(!1),[l,u]=(0,E.useState)(``),d=new Set(e.map(e=>e.toLowerCase())),f=t.filter(e=>e.status===`active`&&!d.has(e.name.toLowerCase())).sort((e,t)=>e.name.localeCompare(t.name)),p=e.length>=3,m=t=>{n(k([...e,t]).slice(0,3)),u(``),r?.(``),c(!1)};return(0,D.jsxs)(`div`,{className:`activity-picker`,role:`group`,"aria-label":`Activities`,children:[(0,D.jsxs)(`span`,{className:`field-label`,children:[`Activities (up to `,3,`)`]}),(0,D.jsxs)(`div`,{className:`chips`,children:[e.map(t=>(0,D.jsxs)(`button`,{type:`button`,className:`chip selected`,disabled:i,"aria-label":`Remove ${t}`,onClick:()=>n(e.filter(e=>e!==t)),children:[t,` ×`]},t)),!p&&!s&&(0,D.jsx)(`button`,{type:`button`,className:`chip add`,disabled:i,onClick:()=>c(!0),children:`+ Add`})]}),s&&!p&&(0,D.jsxs)(`div`,{className:`activity-add`,children:[(0,D.jsx)(`label`,{className:`field-label`,htmlFor:o,children:`Activity name`}),(0,D.jsx)(`input`,{id:o,className:`text`,autoFocus:!0,value:l,readOnly:i,maxLength:60,onChange:e=>{u(e.target.value),r?.(e.target.value)},onKeyDown:e=>{e.key===`Enter`&&O(l)&&(e.preventDefault(),m(l))}}),(0,D.jsx)(`div`,{className:`chips`,role:`group`,"aria-label":`Pick an Activity`,children:f.map(e=>(0,D.jsx)(`button`,{type:`button`,className:`chip`,disabled:i,onClick:()=>m(e.name),children:e.name},e.id))}),(0,D.jsxs)(`div`,{className:`row-actions`,children:[(0,D.jsx)(`button`,{type:`button`,className:`secondary`,disabled:i||!O(l),onClick:()=>m(l),children:`Add`}),(0,D.jsx)(`button`,{type:`button`,className:`link`,disabled:i,onClick:()=>{c(!1),u(``),r?.(``)},children:`Cancel`})]})]}),a&&(0,D.jsx)(`p`,{className:`error`,role:`alert`,children:a})]})}var E,D,O,k;function A(){return(A=e((()=>{E=n(),D=r(),O=e=>e.trim().replace(/\s+/g,` `),k=e=>{let t=new Set;return e.map(O).filter(e=>e&&!t.has(e.toLowerCase())&&t.add(e.toLowerCase()))},ve.__docgenInfo={description:`Change an Entry's Activities: remove one with ×, add up to 3 by picking an Active one or typing a new name (#79).
The value is the list of names; the parent saves it with the Entry.`,methods:[],displayName:`ActivityPicker`,props:{value:{required:!0,tsType:{name:`unknown`},description:``},activities:{required:!0,tsType:{name:`unknown`},description:``},onChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(names: string[]) => void`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},name:`names`}],return:{name:`void`}}},description:``},disabled:{required:!1,tsType:{name:`boolean`},description:``},onDraft:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(draft: string) => void`,signature:{arguments:[{type:{name:`string`},name:`draft`}],return:{name:`void`}}},description:`Called with the name being typed, '' once it is added or cancelled, so the parent can save it too.`},error:{required:!1,tsType:{name:`string`},description:`A message about a name, shown right under the field.`}}}})))()}function ye({entry:e,siblings:t,now:n,timeZone:r,online:i,activities:a=[],activityNames:o=[],onSave:s,onSetActivities:c,onDelete:l,onClose:u}){let d=r,[f,p]=(0,j.useState)(e.text),[m,g]=(0,j.useState)(Date.parse(e.started_at)),[_,ee]=(0,j.useState)(Date.parse(e.ended_at)),[te,v]=(0,j.useState)(()=>[...o]),[ne,re]=(0,j.useState)(null),[ie,oe]=(0,j.useState)(),[ce,le]=(0,j.useState)(``),[ue,y]=(0,j.useState)(),[de,x]=(0,j.useState)(!1),S=_>n+be?N.entry_end_in_future:m>=_?N.entry_end_not_after_start:void 0,C=f.trim()?void 0:N.entry_text_empty,w=(0,j.useMemo)(()=>m<_?ae(t,m,_,e.id)[0]:void 0,[t,m,_,e.id]),T=w&&`${w.text} ${b(Date.parse(w.started_at),d)}–${b(Date.parse(w.ended_at),d)}`,pe=e=>e===`unknown`?`Needs a connection.`:e in N?N[e]:`Couldn't save. Try again.`,me=async(e,t)=>{re(e),oe(void 0),y(void 0);let n=await t();re(null),n.ok?u():n.error===`activity_name_blank`||n.error===`activity_name_too_long`?y(pe(n.error)):n.error!==`session_lost`&&n.error!==`entry_not_found`&&oe(pe(n.error))},he=e=>k(e).map(e=>e.toLowerCase()).join(`|`),ge=k([...te,ce]).slice(0,3),_e=!!c&&he(ge)!==he(o),E=()=>me(`saving`,async()=>{let e=await s({text:f.trim(),started_at:new Date(m).toISOString(),ended_at:new Date(_).toISOString(),time_zone:d});return!e.ok||!_e?e:c(ge)}),D=ne!==null;return(0,M.jsxs)(`div`,{className:`entry-edit`,role:`group`,"aria-label":`Edit ${e.text}`,children:[(0,M.jsx)(`label`,{className:`field-label`,htmlFor:`edit-text-${e.id}`,children:`What I did`}),(0,M.jsx)(`input`,{id:`edit-text-${e.id}`,className:`text`,autoFocus:!0,value:f,readOnly:D,"aria-invalid":!!C,"aria-describedby":C?`edit-text-error-${e.id}`:void 0,onChange:e=>p(e.target.value),onKeyDown:e=>e.key===`Enter`&&!C&&!S&&i&&!D&&void E()}),C&&(0,M.jsx)(`p`,{id:`edit-text-error-${e.id}`,className:`error`,role:`alert`,children:C}),c&&(0,M.jsx)(ve,{value:te,activities:a,disabled:D,error:ue,onDraft:le,onChange:e=>{v(e),y(void 0)}}),(0,M.jsxs)(`div`,{className:`times`,children:[(0,M.jsx)(h,{label:`From`,value:b(m,d),disabled:D,invalid:!!S&&m>=_,describedBy:`edit-time-error-${e.id}`,onChange:e=>g(fe(m,e,d))}),(0,M.jsx)(h,{label:`To`,value:b(_,d),disabled:D,invalid:!!S,describedBy:`edit-time-error-${e.id}`,onChange:e=>ee(fe(_,e,d))})]}),S&&(0,M.jsx)(`p`,{id:`edit-time-error-${e.id}`,className:`error`,role:`alert`,children:S}),(0,M.jsx)(se,{with:T}),!i&&(0,M.jsx)(`p`,{className:`note`,children:`Saving needs a connection.`}),ie&&(0,M.jsx)(`p`,{className:`error`,role:`alert`,children:ie}),(0,M.jsxs)(`div`,{className:`row-actions`,children:[(0,M.jsx)(`button`,{className:`primary small`,onClick:()=>void E(),disabled:D||!!C||!!S||!i,children:ne===`saving`?`Saving…`:`Save`}),(0,M.jsx)(`button`,{className:`secondary`,onClick:u,disabled:D,children:`Cancel`}),de?(0,M.jsxs)(`span`,{children:[`Delete?`,` `,(0,M.jsx)(`button`,{className:`link danger`,onClick:()=>void me(`deleting`,l),disabled:D||!i,children:`Yes`}),` `,(0,M.jsx)(`button`,{className:`link`,onClick:()=>x(!1),disabled:D,children:`No`})]}):(0,M.jsx)(`button`,{className:`link danger`,onClick:()=>x(!0),disabled:D||!i,children:`Delete`})]})]})}var j,M,be,N;function P(){return(P=e((()=>{j=n(),oe(),A(),y(),f(),T(),M=r(),be=6e4,N={entry_text_empty:`Write what you did.`,entry_end_not_after_start:`From must be before To.`,entry_end_in_future:`To can't be later than now.`,time_zone_unknown:`Couldn't save. Try again.`,activity_name_blank:`Write an Activity name.`,activity_name_too_long:`Use 60 characters or fewer.`},ye.__docgenInfo={description:`Inline editor: the row expands in place, one at a time (AC-1.3). Save and Delete need a connection (D3).
The AC-1.2 checks apply; an overlap only warns. No form-open time is sent for an edit.
Changing the text re-tags the Entry unless its Tag source is me (the Server clears the Tag).`,methods:[],displayName:`EntryEditor`,props:{entry:{required:!0,tsType:{name:`intersection`,raw:`Pick<
  Tables['entries']['Row'],
  | 'id'
  | 'text'
  | 'started_at'
  | 'ended_at'
  | 'time_zone'
  | 'category_id'
  | 'tag_source'
  | 'suggested_category_id'
  | 'tagging_gave_up_at'
  | 'created_at'
> &
  // Optional until the UI fixtures and \`useLocalCopy\` carry them (they live in app/src/ui); a refresh always stores them.
  Partial<Pick<Tables['entries']['Row'], 'activity_source'>> & {
    /** The Entry's Activities (0 to 3), oldest first */
    activity_ids?: string[];
  }`,elements:[{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`union`,raw:`| 'id'
| 'text'
| 'started_at'
| 'ended_at'
| 'time_zone'
| 'category_id'
| 'tag_source'
| 'suggested_category_id'
| 'tagging_gave_up_at'
| 'created_at'`,elements:[{name:`literal`,value:`'id'`},{name:`literal`,value:`'text'`},{name:`literal`,value:`'started_at'`},{name:`literal`,value:`'ended_at'`},{name:`literal`,value:`'time_zone'`},{name:`literal`,value:`'category_id'`},{name:`literal`,value:`'tag_source'`},{name:`literal`,value:`'suggested_category_id'`},{name:`literal`,value:`'tagging_gave_up_at'`},{name:`literal`,value:`'created_at'`}]}],raw:`Pick<
  Tables['entries']['Row'],
  | 'id'
  | 'text'
  | 'started_at'
  | 'ended_at'
  | 'time_zone'
  | 'category_id'
  | 'tag_source'
  | 'suggested_category_id'
  | 'tagging_gave_up_at'
  | 'created_at'
>`},{name:`Partial`,elements:[{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`literal`,value:`'activity_source'`}],raw:`Pick<Tables['entries']['Row'], 'activity_source'>`}],raw:`Partial<Pick<Tables['entries']['Row'], 'activity_source'>>`},{name:`signature`,type:`object`,raw:`{
  /** The Entry's Activities (0 to 3), oldest first */
  activity_ids?: string[];
}`,signature:{properties:[{key:`activity_ids`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1},description:`The Entry's Activities (0 to 3), oldest first`}]}}]},description:``},siblings:{required:!0,tsType:{name:`unknown`},description:`Other Entries of the week, for the overlap warning.`},now:{required:!0,tsType:{name:`number`},description:``},timeZone:{required:!0,tsType:{name:`string`},description:`The device zone, as the row shows it, so the row and its editor agree after a zone change.`},online:{required:!0,tsType:{name:`boolean`},description:``},activities:{required:!1,tsType:{name:`unknown`},description:"All of mine; the picker offers the Active ones. Without `onSetActivities` there is no picker.",defaultValue:{value:`[]`,computed:!1}},activityNames:{required:!1,tsType:{name:`unknown`},description:`The Entry's current Activity names (0 to 3), oldest first.`,defaultValue:{value:`[]`,computed:!1}},onSave:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(fields: EntryFields) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`union`,raw:`'text' | 'started_at' | 'ended_at' | 'time_zone'`,elements:[{name:`literal`,value:`'text'`},{name:`literal`,value:`'started_at'`},{name:`literal`,value:`'ended_at'`},{name:`literal`,value:`'time_zone'`}]}],raw:`Pick<Tables['entries']['Row'], 'text' | 'started_at' | 'ended_at' | 'time_zone'>`},name:`fields`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}}},description:``},onSetActivities:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(names: string[]) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},name:`names`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}}},description:`Called after the fields are saved, and only when the list changed; empty = none.`},onDelete:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => Promise<Result<unknown>>`,signature:{arguments:[],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}}},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Called after a confirmed save or delete, and on Cancel.`}}}})))()}function xe({entry:e,category:t,activities:n=[],timeZone:r,onEdit:i,onTag:a}){let o=b(Date.parse(e.started_at),r),s=b(Date.parse(e.ended_at),r),c=n.map(e=>e.name).join(` · `);return(0,F.jsxs)(`div`,{className:`entry`,children:[(0,F.jsxs)(`button`,{className:`what`,onClick:i,"aria-label":`Edit ${e.text}, ${o}–${s}${c?`, ${c}`:``}`,children:[(0,F.jsx)(`span`,{className:`text`,children:e.text}),` `,(0,F.jsxs)(`span`,{className:`when`,children:[o,`–`,s]}),c&&(0,F.jsxs)(F.Fragment,{children:[` `,(0,F.jsx)(`span`,{className:`act`,children:c})]})]}),(0,F.jsxs)(`button`,{className:t?`tag`:`tag neutral`,style:t?{background:C(t.name)}:void 0,onClick:e=>a(e.currentTarget),"aria-label":`Category: ${t?.name??`Untagged`}. Change`,children:[t?.name??`Untagged`,` ▾`]}),!t&&e.tagging_gave_up_at&&(0,F.jsx)(`span`,{className:`gaveup`,children:`Couldn't tag this one. Pick a category.`})]})}var F;function Se(){return(Se=e((()=>{T(),F=r(),xe.__docgenInfo={description:`One Entry in the Day view list. Tap the text or times to edit it in place; tap the Tag to change it.
The "couldn't tag" note shows only when tagging gave up and the Entry has no Tag (AC-3.2).`,methods:[],displayName:`EntryRow`,props:{entry:{required:!0,tsType:{name:`intersection`,raw:`Pick<
  Tables['entries']['Row'],
  | 'id'
  | 'text'
  | 'started_at'
  | 'ended_at'
  | 'time_zone'
  | 'category_id'
  | 'tag_source'
  | 'suggested_category_id'
  | 'tagging_gave_up_at'
  | 'created_at'
> &
  // Optional until the UI fixtures and \`useLocalCopy\` carry them (they live in app/src/ui); a refresh always stores them.
  Partial<Pick<Tables['entries']['Row'], 'activity_source'>> & {
    /** The Entry's Activities (0 to 3), oldest first */
    activity_ids?: string[];
  }`,elements:[{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`union`,raw:`| 'id'
| 'text'
| 'started_at'
| 'ended_at'
| 'time_zone'
| 'category_id'
| 'tag_source'
| 'suggested_category_id'
| 'tagging_gave_up_at'
| 'created_at'`,elements:[{name:`literal`,value:`'id'`},{name:`literal`,value:`'text'`},{name:`literal`,value:`'started_at'`},{name:`literal`,value:`'ended_at'`},{name:`literal`,value:`'time_zone'`},{name:`literal`,value:`'category_id'`},{name:`literal`,value:`'tag_source'`},{name:`literal`,value:`'suggested_category_id'`},{name:`literal`,value:`'tagging_gave_up_at'`},{name:`literal`,value:`'created_at'`}]}],raw:`Pick<
  Tables['entries']['Row'],
  | 'id'
  | 'text'
  | 'started_at'
  | 'ended_at'
  | 'time_zone'
  | 'category_id'
  | 'tag_source'
  | 'suggested_category_id'
  | 'tagging_gave_up_at'
  | 'created_at'
>`},{name:`Partial`,elements:[{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`literal`,value:`'activity_source'`}],raw:`Pick<Tables['entries']['Row'], 'activity_source'>`}],raw:`Partial<Pick<Tables['entries']['Row'], 'activity_source'>>`},{name:`signature`,type:`object`,raw:`{
  /** The Entry's Activities (0 to 3), oldest first */
  activity_ids?: string[];
}`,signature:{properties:[{key:`activity_ids`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1},description:`The Entry's Activities (0 to 3), oldest first`}]}}]},description:``},category:{required:!1,tsType:{name:`Pick`,elements:[{name:`signature['Tables']['categories']['Row']`,raw:`Tables['categories']['Row']`},{name:`union`,raw:`'id' | 'name' | 'description' | 'status'`,elements:[{name:`literal`,value:`'id'`},{name:`literal`,value:`'name'`},{name:`literal`,value:`'description'`},{name:`literal`,value:`'status'`}]}],raw:`Pick<Tables['categories']['Row'], 'id' | 'name' | 'description' | 'status'>`},description:``},activities:{required:!1,tsType:{name:`unknown`},description:`Shown after the text as "A · B" when the Entry has any.`,defaultValue:{value:`[]`,computed:!1}},timeZone:{required:!0,tsType:{name:`string`},description:``},onEdit:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onTag:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(opener: HTMLElement) => void`,signature:{arguments:[{type:{name:`HTMLElement`},name:`opener`}],return:{name:`void`}}},description:``}}}})))()}function Ce({entry:e,categories:t,online:n,onPick:r,onClose:i,returnFocusTo:a}){let o=(0,I.useRef)(null),[s,c]=(0,I.useState)(),[l,u]=(0,I.useState)(!1),d=t.filter(e=>e.status===`active`);(0,I.useEffect)(()=>(o.current?.querySelector(`button`)?.focus(),()=>a?.focus()),[a]);let f=e=>{if(e.key===`Escape`){i();return}if(e.key!==`Tab`)return;let t=[...o.current?.querySelectorAll(`button:not(:disabled)`)??[]];if(t.length===0)return;let n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())},p=async e=>{if(l)return;if(!n){c(`Needs a connection.`);return}u(!0),c(void 0);let t=await r(e);u(!1),t.ok||t.error===`entry_not_found`||t.error===`session_lost`?i():c(t.error===`category_not_active`?`Pick another category.`:t.error===`unknown`?`Needs a connection.`:`Couldn't save. Try again.`)};return(0,L.jsx)(`div`,{className:`sheet-backdrop`,onClick:i,children:(0,L.jsxs)(`div`,{ref:o,className:`sheet`,role:`dialog`,"aria-modal":`true`,"aria-label":`Category for ${e.text}`,onClick:e=>e.stopPropagation(),onKeyDown:f,children:[(0,L.jsx)(`strong`,{children:e.text}),(0,L.jsx)(`ul`,{children:d.map(t=>(0,L.jsx)(`li`,{children:(0,L.jsxs)(`button`,{onClick:()=>void p(t.id),disabled:l,children:[(0,L.jsx)(`span`,{className:`dot`,style:{background:C(t.name)}}),t.name,t.id===e.category_id?` ✓`:``]})},t.id))}),s&&(0,L.jsx)(`p`,{className:`error`,role:`alert`,children:s}),(0,L.jsx)(`button`,{className:`secondary`,onClick:i,disabled:l,children:`Cancel`})]})})}var I,L;function we(){return(we=e((()=>{I=n(),T(),L=r(),Ce.__docgenInfo={description:`Sheet to change an Entry's Tag. Active Categories only (AC-4.1). It traps focus, Escape closes it,
and focus returns to the Tag button that opened it.`,methods:[],displayName:`TagPicker`,props:{entry:{required:!0,tsType:{name:`Pick`,elements:[{name:`intersection`,raw:`Pick<
  Tables['entries']['Row'],
  | 'id'
  | 'text'
  | 'started_at'
  | 'ended_at'
  | 'time_zone'
  | 'category_id'
  | 'tag_source'
  | 'suggested_category_id'
  | 'tagging_gave_up_at'
  | 'created_at'
> &
  // Optional until the UI fixtures and \`useLocalCopy\` carry them (they live in app/src/ui); a refresh always stores them.
  Partial<Pick<Tables['entries']['Row'], 'activity_source'>> & {
    /** The Entry's Activities (0 to 3), oldest first */
    activity_ids?: string[];
  }`,elements:[{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`union`,raw:`| 'id'
| 'text'
| 'started_at'
| 'ended_at'
| 'time_zone'
| 'category_id'
| 'tag_source'
| 'suggested_category_id'
| 'tagging_gave_up_at'
| 'created_at'`,elements:[{name:`literal`,value:`'id'`},{name:`literal`,value:`'text'`},{name:`literal`,value:`'started_at'`},{name:`literal`,value:`'ended_at'`},{name:`literal`,value:`'time_zone'`},{name:`literal`,value:`'category_id'`},{name:`literal`,value:`'tag_source'`},{name:`literal`,value:`'suggested_category_id'`},{name:`literal`,value:`'tagging_gave_up_at'`},{name:`literal`,value:`'created_at'`}]}],raw:`Pick<
  Tables['entries']['Row'],
  | 'id'
  | 'text'
  | 'started_at'
  | 'ended_at'
  | 'time_zone'
  | 'category_id'
  | 'tag_source'
  | 'suggested_category_id'
  | 'tagging_gave_up_at'
  | 'created_at'
>`},{name:`Partial`,elements:[{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`literal`,value:`'activity_source'`}],raw:`Pick<Tables['entries']['Row'], 'activity_source'>`}],raw:`Partial<Pick<Tables['entries']['Row'], 'activity_source'>>`},{name:`signature`,type:`object`,raw:`{
  /** The Entry's Activities (0 to 3), oldest first */
  activity_ids?: string[];
}`,signature:{properties:[{key:`activity_ids`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1},description:`The Entry's Activities (0 to 3), oldest first`}]}}]},{name:`union`,raw:`'text' | 'category_id'`,elements:[{name:`literal`,value:`'text'`},{name:`literal`,value:`'category_id'`}]}],raw:`Pick<EntryRow, 'text' | 'category_id'>`},description:``},categories:{required:!0,tsType:{name:`unknown`},description:``},online:{required:!0,tsType:{name:`boolean`},description:``},onPick:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(categoryId: string) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`string`},name:`categoryId`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}}},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},returnFocusTo:{required:!1,tsType:{name:`union`,raw:`HTMLElement | null`,elements:[{name:`HTMLElement`},{name:`null`}]},description:``}}}})))()}function Te({date:e,timeZone:t,now:n,entries:r,known:i=r,categories:a,activities:s=[],slots:u=[],refreshedAt:d,connection:f=`online`,load:h=`ready`,actions:g,onPickDay:ie,onRetry:ae,initialSheet:oe,initialText:se,initialEditId:ce,initialPickerId:y}){let S=o(),[w,T]=(0,R.useState)(oe?{mode:oe,opener:null}:null),[fe,pe]=(0,R.useState)(!1),[he,_e]=(0,R.useState)(ce),[ve,E]=(0,R.useState)(y?{id:y,opener:null}:void 0),[D,O]=(0,R.useState)(null),k=(0,R.useRef)(null);(0,R.useLayoutEffect)(()=>{D&&k.current?.scrollIntoView?.({block:`nearest`})},[D]),(0,R.useEffect)(()=>{if(!fe)return;let e=setTimeout(()=>pe(!1),2e3);return()=>clearTimeout(e)},[fe]);let A=(0,R.useMemo)(()=>{let t=t=>async(...n)=>{O(null);let r=await t(...n);return!r.ok&&r.error===`entry_not_found`&&O(e),r};return{createEntry:g.createEntry,editEntry:t(g.editEntry),deleteEntry:t(g.deleteEntry),setEntryTag:t(g.setEntryTag),setEntryActivities:g.setEntryActivities&&t(g.setEntryActivities)}},[g,e]),j=f!==`offline`,M=te(n,t),be=e===M,N=p(v(e,t).start,t),P=(0,R.useMemo)(()=>v(e,t),[e,t]),F=(0,R.useMemo)(()=>ee(r,P,n),[r,P,n]),Se=(0,R.useMemo)(()=>re(r,P,n),[r,P,n]),I=(0,R.useMemo)(()=>ne(r,P,n),[r,P,n]),L=(0,R.useMemo)(()=>[0,1,2,3,4,5,6].map(e=>{let i=_(N,e),a=v(i,t);return{date:i,start:a.start,logged:ne(r,a,n),span:a.end-a.start}}),[N,t,r,n]),we=(0,R.useMemo)(()=>new Map(a.map(e=>[e.id,e])),[a]),Te=(0,R.useMemo)(()=>new Map(s.map(e=>[e.id,e])),[s]),ke=e=>[...new Set(e.activity_ids??[])].flatMap(e=>Te.get(e)??[]),Ae=ve&&r.find(e=>e.id===ve.id),je=d?b(Date.parse(d),t):null,B=P.end-P.start,Me=e=>`${e/B*100}%`,V=e=>{O(null),_e(void 0),ie(e)},H=p(n,t),Ne=w?(0,z.jsx)(ue,{mode:w.mode,day:e,entries:i,timeZone:t,now:n,connection:f,loading:h===`loading`,activities:s,slots:u,initialText:se,returnFocusTo:w.opener,onSave:A.createEntry,onSaved:()=>{T(null),pe(!0)},onClose:()=>T(null)},w.mode.kind===`now`?`now`:`fill:${w.mode.start}`):Ae?(0,z.jsx)(Ce,{entry:Ae,categories:a,online:j,returnFocusTo:ve?.opener,onPick:e=>A.setEntryTag(Ae.id,e),onClose:()=>E(void 0)}):void 0;return(0,z.jsxs)(me,{tab:`day`,busy:h===`loading`,overlay:Ne,fab:Ne?void 0:(0,z.jsx)(le,{onOpen:e=>T({mode:{kind:`now`},opener:e})}),children:[(0,z.jsx)(l,{state:f,refreshedAt:je}),(0,z.jsxs)(`header`,{className:`day-head`,children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`h1`,{children:be?`Today`:de(P.start,t,!0)}),(0,z.jsxs)(`p`,{className:`sub`,children:[be?`${de(P.start,t,!0)} · `:``,`week of `,Oe(N,t)]})]}),(0,z.jsxs)(`div`,{className:`wnav`,role:`group`,"aria-label":`Choose week`,children:[!be&&(0,z.jsx)(`button`,{className:`today-btn`,onClick:()=>V(M),children:`Today`}),S?(0,z.jsx)(c,{className:`icon-btn`,to:`/week`,"aria-label":`Week review`,children:(0,z.jsx)(Ee,{})}):(0,z.jsx)(`a`,{className:`icon-btn`,href:`/week`,"aria-label":`Week review`,children:(0,z.jsx)(Ee,{})}),(0,z.jsx)(`button`,{className:`icon-btn`,"aria-label":`Previous week`,onClick:()=>V(_(e,-7)),children:(0,z.jsx)(De,{left:!0})}),(0,z.jsx)(`button`,{className:`icon-btn`,"aria-label":`Next week`,disabled:N>=H,onClick:()=>{let t=_(e,7);V(t>M?M:t)},children:(0,z.jsx)(De,{})})]})]}),(0,z.jsx)(`nav`,{className:`strip`,"aria-label":`Days of the week`,children:L.map(n=>(0,z.jsxs)(`button`,{disabled:n.date>M,"aria-current":n.date===e?`date`:void 0,className:n.date===M?`today`:void 0,onClick:()=>V(n.date),children:[(0,z.jsx)(`span`,{children:new Intl.DateTimeFormat(`en-GB`,{timeZone:t,weekday:`short`}).format(n.start)}),` `,(0,z.jsx)(`b`,{children:new Intl.DateTimeFormat(`en-GB`,{timeZone:t,day:`numeric`}).format(n.start)}),` `,(0,z.jsxs)(`span`,{className:`sr-only`,children:[new Intl.DateTimeFormat(`en-GB`,{timeZone:t,month:`short`}).format(n.start),n.date>M?``:`, ${x(n.logged)} logged`]}),(0,z.jsx)(`span`,{className:`fill`,children:(0,z.jsx)(`span`,{style:{width:`${Math.min(n.logged/n.span,1)*100}%`}})})]},n.date))}),D===e&&(0,z.jsx)(`p`,{ref:k,className:`error notice`,role:`alert`,children:`This Entry was deleted.`}),(0,z.jsx)(`p`,{className:`status day-status`,"aria-live":`polite`,children:fe?`Saved.`:``}),h===`loading`&&(0,z.jsx)(z.Fragment,{children:[1,2,3,4].map(e=>(0,z.jsx)(m,{style:{margin:`10px 0`}},e))}),h===`offline-earlier-week`&&(0,z.jsxs)(`div`,{className:`empty`,children:[`Earlier days need a connection.`,(0,z.jsx)(`div`,{children:(0,z.jsx)(`button`,{className:`secondary`,style:{marginTop:12},onClick:ae,children:`Retry`})})]}),h===`session-lost-earlier-week`&&(0,z.jsx)(`div`,{className:`empty`,children:`Sign in to see earlier days.`}),h===`ready`&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`div`,{className:`cover`,role:`img`,"aria-label":`Logged ${x(I)} of the day`,children:Se.map(e=>{let t=e.categoryId?we.get(e.categoryId):void 0;return(0,z.jsx)(`span`,{style:{left:Me(e.start-P.start),width:Me(e.end-e.start),background:t?C(t.name):`var(--neutral-bar)`}},e.start)})}),(0,z.jsxs)(`div`,{className:`axis`,"aria-hidden":`true`,children:[(0,z.jsx)(`span`,{children:`00`}),(0,z.jsx)(`span`,{children:`06`}),(0,z.jsx)(`span`,{children:`12`}),(0,z.jsx)(`span`,{children:`18`}),(0,z.jsx)(`span`,{children:`24`})]}),(0,z.jsxs)(`div`,{className:`day-sum`,children:[(0,z.jsxs)(`span`,{children:[`Logged `,x(I)]}),(0,z.jsx)(ge,{time:je})]}),(0,z.jsx)(`section`,{className:`day-list`,"aria-label":`Entries on ${de(P.start,t,!0)}`,children:F.map(i=>{if(i.kind===`slot`){let r=F.length===1,a=i.end===n?`now`:i.end===P.end?`24:00`:b(i.end,t);return(0,z.jsxs)(`div`,{className:`slot`,children:[!r&&(0,z.jsxs)(`span`,{className:`when`,children:[b(i.start,t),`–`,a]}),(0,z.jsx)(`span`,{className:`what`,children:r?`Nothing logged`:`${x(i.end-i.start)} unlogged`}),(0,z.jsx)(`button`,{className:`link`,"aria-label":`Fill ${b(i.start,t)}–${a}`,onClick:t=>T({mode:{kind:`fill`,start:i.start,end:i.end,day:e},opener:t.currentTarget}),children:`Fill`})]},`slot-${i.start}`)}let a=i.entry;return a.id===he?(0,z.jsx)(ye,{entry:a,siblings:r,now:n,timeZone:t,online:j,activities:s,activityNames:ke(a).map(e=>e.name),onSetActivities:A.setEntryActivities&&(e=>A.setEntryActivities(a.id,e)),onSave:e=>A.editEntry(a.id,e),onDelete:()=>A.deleteEntry(a.id),onClose:()=>_e(void 0)},a.id):(0,z.jsx)(xe,{entry:a,category:a.category_id?we.get(a.category_id):void 0,activities:ke(a),timeZone:t,onEdit:()=>_e(a.id),onTag:e=>E({id:a.id,opener:e})},a.id)})})]})]})}var R,z,Ee,De,Oe;function ke(){return(ke=e((()=>{R=n(),i(),s(),a(),g(),u(),P(),Se(),ie(),ce(),S(),pe(),he(),d(),we(),w(),_e(),T(),z=r(),Ee=()=>(0,z.jsx)(`svg`,{width:`22`,height:`22`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,z.jsx)(`path`,{d:`M5 20V11M12 20V4M19 20v-6`})}),De=({left:e})=>(0,z.jsx)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,z.jsx)(`path`,{d:e?`M15 5l-7 7 7 7`:`M9 5l7 7-7 7`})}),Oe=(e,t)=>{let n=v(e,t).start,r=v(_(e,6),t).start,i=e=>new Intl.DateTimeFormat(`en-GB`,{timeZone:t,month:`short`}).format(e),a=e=>new Intl.DateTimeFormat(`en-GB`,{timeZone:t,day:`numeric`}).format(e);return i(n)===i(r)?`${i(n)} ${a(n)}–${a(r)}`:`${i(n)} ${a(n)} – ${i(r)} ${a(r)}`},Te.__docgenInfo={description:`The Day view (05-ui D5, AC-1.4): a week strip to pick the day, the day's coverage, its Entries in order with
Unlogged slots to Fill, inline edit and Tag, and a floating + to log now.`,methods:[],displayName:`DayView`,props:{date:{required:!0,tsType:{name:`string`},description:"The day shown, `YYYY-MM-DD`."},timeZone:{required:!0,tsType:{name:`string`},description:``},now:{required:!0,tsType:{name:`number`},description:``},entries:{required:!0,tsType:{name:`unknown`},description:`Entries that touch the day's week (for the strip and the list).`},known:{required:!1,tsType:{name:`unknown`},description:`Every Entry known on the phone, for the Log sheet's prefill, Recent chips and overlap check.`,defaultValue:{value:`entries`,computed:!1}},categories:{required:!0,tsType:{name:`unknown`},description:``},activities:{required:!1,tsType:{name:`unknown`},description:`All of mine, Active and merged, and the slot counts for the Log sheet's chips.`,defaultValue:{value:`[]`,computed:!1}},slots:{required:!1,tsType:{name:`unknown`},description:``,defaultValue:{value:`[]`,computed:!1}},refreshedAt:{required:!0,tsType:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]},description:`ISO time of the last Local copy refresh; null = never.`},connection:{required:!1,tsType:{name:`union`,raw:`'online' | 'offline' | 'signed-out'`,elements:[{name:`literal`,value:`'online'`},{name:`literal`,value:`'offline'`},{name:`literal`,value:`'signed-out'`}]},description:``,defaultValue:{value:`'online'`,computed:!1}},load:{required:!1,tsType:{name:`union`,raw:`'ready' | 'loading' | 'offline-earlier-week' | 'session-lost-earlier-week'`,elements:[{name:`literal`,value:`'ready'`},{name:`literal`,value:`'loading'`},{name:`literal`,value:`'offline-earlier-week'`},{name:`literal`,value:`'session-lost-earlier-week'`}]},description:``,defaultValue:{value:`'ready'`,computed:!1}},actions:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  createEntry: (entry: NewEntry) => Promise<Result<unknown>>;
  editEntry: (id: string, fields: EntryFields) => Promise<Result<unknown>>;
  deleteEntry: (id: string) => Promise<Result<unknown>>;
  setEntryTag: (entryId: string, categoryId: string) => Promise<Result<unknown>>;
  /** Replaces the Entry's Activities (0 to 3 names; empty clears). Without it the editor has no Activity picker. */
  setEntryActivities?: (entryId: string, names: string[]) => Promise<Result<unknown>>;
}`,signature:{properties:[{key:`createEntry`,value:{name:`signature`,type:`function`,raw:`(entry: NewEntry) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`intersection`,raw:`EntryFields & Pick<Tables['entries']['Row'], 'id' | 'form_opened_at'>`,elements:[{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`union`,raw:`'text' | 'started_at' | 'ended_at' | 'time_zone'`,elements:[{name:`literal`,value:`'text'`},{name:`literal`,value:`'started_at'`},{name:`literal`,value:`'ended_at'`},{name:`literal`,value:`'time_zone'`}]}],raw:`Pick<Tables['entries']['Row'], 'text' | 'started_at' | 'ended_at' | 'time_zone'>`},{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`union`,raw:`'id' | 'form_opened_at'`,elements:[{name:`literal`,value:`'id'`},{name:`literal`,value:`'form_opened_at'`}]}],raw:`Pick<Tables['entries']['Row'], 'id' | 'form_opened_at'>`}]},name:`entry`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}},required:!0}},{key:`editEntry`,value:{name:`signature`,type:`function`,raw:`(id: string, fields: EntryFields) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`string`},name:`id`},{type:{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`union`,raw:`'text' | 'started_at' | 'ended_at' | 'time_zone'`,elements:[{name:`literal`,value:`'text'`},{name:`literal`,value:`'started_at'`},{name:`literal`,value:`'ended_at'`},{name:`literal`,value:`'time_zone'`}]}],raw:`Pick<Tables['entries']['Row'], 'text' | 'started_at' | 'ended_at' | 'time_zone'>`},name:`fields`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}},required:!0}},{key:`deleteEntry`,value:{name:`signature`,type:`function`,raw:`(id: string) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`string`},name:`id`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}},required:!0}},{key:`setEntryTag`,value:{name:`signature`,type:`function`,raw:`(entryId: string, categoryId: string) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`string`},name:`entryId`},{type:{name:`string`},name:`categoryId`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}},required:!0}},{key:`setEntryActivities`,value:{name:`signature`,type:`function`,raw:`(entryId: string, names: string[]) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`string`},name:`entryId`},{type:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},name:`names`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}},required:!1},description:`Replaces the Entry's Activities (0 to 3 names; empty clears). Without it the editor has no Activity picker.`}]}},description:``},onPickDay:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(date: string) => void`,signature:{arguments:[{type:{name:`string`},name:`date`}],return:{name:`void`}}},description:``},onRetry:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},initialSheet:{required:!1,tsType:{name:`union`,raw:`{ kind: 'now' } | { kind: 'fill'; start: number; end: number; day: string }`,elements:[{name:`signature`,type:`object`,raw:`{ kind: 'now' }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`'now'`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ kind: 'fill'; start: number; end: number; day: string }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`'fill'`,required:!0}},{key:`start`,value:{name:`number`,required:!0}},{key:`end`,value:{name:`number`,required:!0}},{key:`day`,value:{name:`string`,required:!0}}]}}]},description:`Start with a sheet, editor or Tag picker open (stories, Nudge).`},initialText:{required:!1,tsType:{name:`string`},description:``},initialEditId:{required:!1,tsType:{name:`string`},description:``},initialPickerId:{required:!1,tsType:{name:`string`},description:``}}}})))()}var Ae=t({EarlierDayOffline:()=>Ge,EarlierDaySignedOut:()=>Ke,EditActivity:()=>nt,EditActivityAdding:()=>$,EditActivityBlank:()=>tt,EditActivityFull:()=>Q,EditActivityTooLong:()=>et,EditInline:()=>He,EmptyDay:()=>K,Fill:()=>Y,FillFails:()=>Ve,Loading:()=>We,LogNow:()=>q,LogNowActivityChips:()=>Ze,LogNowPastDay:()=>J,LogNowTyping:()=>Be,LongList:()=>X,Offline:()=>Je,PastDay:()=>G,SignedOut:()=>Ye,TagPickerOpen:()=>Ue,Today:()=>W,WithActivities:()=>Xe,__namedExportsOrder:()=>it,default:()=>ze}),je,B,Me,V,H,Ne,Pe,Fe,Ie,U,Le,Re,ze,W,G,K,q,Be,J,Y,Ve,He,Ue,We,Ge,Ke,qe,X,Je,Ye,Z,Xe,Ze,Qe,$e,et,tt,nt,rt,Q,$,it;function at(){return(at=e((()=>{ke(),{expect:je}=__STORYBOOK_MODULE_TEST__,B=(e,t)=>({id:e,name:t,description:t,status:`active`}),Me=[B(`deep`,`Deep`),B(`shallow`,`Shallow`),B(`maintenance`,`Maintenance`),B(`recovery`,`Recovery`),B(`waste`,`Waste`)],V=(e,t,n,r,i,a)=>({id:e,text:n,started_at:`2026-11-${t}T${r}:00Z`,ended_at:`2026-11-${t}T${i}:00Z`,created_at:`2026-11-${t}T${i}:00Z`,time_zone:`UTC`,category_id:a,tag_source:a?`ai`:null,suggested_category_id:null,tagging_gave_up_at:null}),H=[V(`m1`,`09`,`Planning`,`16:00`,`18:00`,`deep`),V(`m2`,`09`,`Dinner`,`18:00`,`19:00`,`recovery`),V(`t1`,`10`,`Email triage`,`07:00`,`08:00`,`shallow`),V(`t2`,`10`,`Wrote design doc`,`08:00`,`10:00`,`deep`),V(`t3`,`10`,`Standup`,`10:00`,`10:15`,null),V(`t4`,`10`,`Lunch walk`,`11:45`,`12:45`,`recovery`),{...V(`t5`,`10`,`Parking permit`,`12:45`,`13:05`,null),tagging_gave_up_at:`2026-11-10T13:30:00Z`},V(`t6`,`10`,`Code review`,`13:05`,`14:25`,`deep`)],Ne=[{id:`ca`,name:`Company A`,status:`active`,merged_into_id:null},{id:`lu`,name:`Lunch`,status:`active`,merged_into_id:null},{id:`sp`,name:`Side project`,status:`active`,merged_into_id:null}],Pe={t1:[`ca`],t2:[`ca`,`sp`],t4:[`lu`],t6:[`ca`],m1:[`sp`]},Fe=H.map(e=>({...e,activity_ids:Pe[e.id]??[]})),Ie=[{activity_id:`ca`,dow:2,hour:14,n:6},{activity_id:`lu`,dow:2,hour:14,n:3},{activity_id:`sp`,dow:1,hour:20,n:2}],U=(e={ok:!0,data:null})=>()=>new Promise(t=>setTimeout(()=>t(e),600)),Le={createEntry:U(),editEntry:U(),deleteEntry:U(),setEntryTag:U(),setEntryActivities:U()},Re=e=>Date.parse(e),ze={title:`Screens/1 Day`,component:Te,args:{date:`2026-11-10`,timeZone:`UTC`,now:Re(`2026-11-10T14:35:00Z`),entries:H,categories:Me,refreshedAt:`2026-11-10T14:30:00Z`,actions:Le,onPickDay:()=>{}},parameters:{docs:{description:{component:`The home screen (05-ui D5): a week strip, the day's coverage, its Entries with Unlogged slots to Fill, and a floating + to log now. Tap + or Fill to try the mock save.`}}}},W={},G={name:`Past day (Mon 9)`,args:{date:`2026-11-09`}},K={name:`Nothing logged`,args:{date:`2026-11-09`,entries:H.filter(e=>!e.id.startsWith(`m`))}},q={name:`Log now (+)`,args:{initialSheet:{kind:`now`}}},Be={name:`Log now: typing`,args:{initialSheet:{kind:`now`},initialText:`Reading PR reviews`}},J={name:`Log now on a past day (Mon 9)`,args:{date:`2026-11-09`,initialSheet:{kind:`now`}}},Y={name:`Fill a slot (Mon 9, 19:00–23:30)`,args:{date:`2026-11-09`,entries:[...H,V(`m3`,`09`,`Late call`,`23:30`,`23:50`,`shallow`)],initialSheet:{kind:`fill`,start:Re(`2026-11-09T19:00:00Z`),end:Re(`2026-11-09T23:30:00Z`),day:`2026-11-09`},initialText:`Reading`}},Ve={name:`Fill: save fails`,args:{...Y.args,actions:{...Le,createEntry:U({ok:!1,error:`unknown`})}},parameters:{docs:{description:{story:`Tap Save to see "Needs a connection."; the text stays.`}}}},He={name:`Edit an Entry inline`,args:{initialEditId:`t2`}},Ue={name:`Change a Tag`,args:{initialPickerId:`t3`}},We={args:{load:`loading`,refreshedAt:null}},Ge={name:`Earlier day: offline`,args:{date:`2026-10-21`,entries:[],load:`offline-earlier-week`,connection:`offline`}},Ke={name:`Earlier day: signed out`,args:{date:`2026-10-21`,entries:[],load:`session-lost-earlier-week`,connection:`signed-out`}},qe=Array.from({length:14},(e,t)=>{let n=String(t+7).padStart(2,`0`);return V(`l${t}`,`10`,`Block ${t+1}`,`${n}:00`,`${n}:50`,t%3?`deep`:`shallow`)}),X={name:`Long list (scrolled to the bottom)`,args:{entries:qe,now:Re(`2026-11-10T23:55:00Z`)},parameters:{docs:{description:{story:`Scrolled to the end, the last row sits fully above the + (issue #70).`}}},play:async({canvasElement:e})=>{let t=e.querySelector(`.phone-body`);t.scrollTop=t.scrollHeight,await new Promise(e=>setTimeout(e,300));let n=t.querySelectorAll(`.entry`),r=n[n.length-1].getBoundingClientRect(),i=e.querySelector(`.fab-dock`).getBoundingClientRect(),a=e.querySelector(`.fab`),o=i.top-a.offsetHeight-parseFloat(getComputedStyle(a).bottom);await je(r.bottom).toBeLessThanOrEqual(o)}},Je={args:{connection:`offline`}},Ye={args:{connection:`signed-out`}},Z={entries:Fe,activities:Ne,slots:Ie},Xe={name:`With Activities: shown on each Entry`,args:Z},Ze={name:`With Activities: Log now chips`,args:{...Z,initialSheet:{kind:`now`}}},Qe=e=>({...Le,editEntry:()=>Promise.resolve({ok:!0,data:null}),setEntryActivities:()=>Promise.resolve({ok:!1,error:e})}),$e=async({canvasElement:e})=>{await new Promise(e=>setTimeout(e,100)),[...e.querySelectorAll(`.activity-picker button`)].find(e=>e.textContent===`+ Add`)?.click(),await new Promise(e=>setTimeout(e,50));let t=e.querySelector(`.activity-picker input`);Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,`value`).set.call(t,`Side project`),t.dispatchEvent(new Event(`input`,{bubbles:!0})),await new Promise(e=>setTimeout(e,50)),[...e.querySelectorAll(`.activity-picker .row-actions button`)].find(e=>e.textContent===`Add`)?.click(),await new Promise(e=>setTimeout(e,50)),[...e.querySelectorAll(`.entry-edit .row-actions button`)].find(e=>e.textContent===`Save`)?.click(),await new Promise(e=>setTimeout(e,100))},et={name:`With Activities: edit refused, name too long`,args:{...Z,initialEditId:`t2`,actions:Qe(`activity_name_too_long`)},play:$e},tt={name:`With Activities: edit refused, name blank`,args:{...Z,initialEditId:`t2`,actions:Qe(`activity_name_blank`)},play:$e},nt={name:`With Activities: edit an Entry with two Activities`,args:{...Z,initialEditId:`t2`}},rt=Fe.map(e=>e.id===`t2`?{...e,activity_ids:[`ca`,`lu`,`sp`]}:e),Q={name:`With Activities: edit an Entry at 3 (no + Add)`,args:{...Z,entries:rt,initialEditId:`t2`}},$={name:`With Activities: adding one`,args:{...Z,initialEditId:`t1`},play:async({canvasElement:e})=>{await new Promise(e=>setTimeout(e,100)),[...e.querySelectorAll(`.activity-picker button`)].find(e=>e.textContent===`+ Add`)?.click(),await new Promise(e=>setTimeout(e,100))}},it=[`Today`,`PastDay`,`EmptyDay`,`LogNow`,`LogNowTyping`,`LogNowPastDay`,`Fill`,`FillFails`,`EditInline`,`TagPickerOpen`,`Loading`,`EarlierDayOffline`,`EarlierDaySignedOut`,`LongList`,`Offline`,`SignedOut`,`WithActivities`,`LogNowActivityChips`,`EditActivityTooLong`,`EditActivityBlank`,`EditActivity`,`EditActivityFull`,`EditActivityAdding`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Past day (Mon 9)',
  args: {
    date: '2026-11-09'
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Nothing logged',
  args: {
    date: '2026-11-09',
    entries: entries.filter(e => !e.id.startsWith('m'))
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Log now (+)',
  args: {
    initialSheet: {
      kind: 'now'
    }
  }
}`,...q.parameters?.docs?.source}}},Be.parameters={...Be.parameters,docs:{...Be.parameters?.docs,source:{originalSource:`{
  name: 'Log now: typing',
  args: {
    initialSheet: {
      kind: 'now'
    },
    initialText: 'Reading PR reviews'
  }
}`,...Be.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Log now on a past day (Mon 9)',
  args: {
    date: '2026-11-09',
    initialSheet: {
      kind: 'now'
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Fill a slot (Mon 9, 19:00–23:30)',
  args: {
    date: '2026-11-09',
    entries: [...entries, entry('m3', '09', 'Late call', '23:30', '23:50', 'shallow')],
    initialSheet: {
      kind: 'fill',
      start: at('2026-11-09T19:00:00Z'),
      end: at('2026-11-09T23:30:00Z'),
      day: '2026-11-09'
    },
    initialText: 'Reading'
  }
}`,...Y.parameters?.docs?.source}}},Ve.parameters={...Ve.parameters,docs:{...Ve.parameters?.docs,source:{originalSource:`{
  name: 'Fill: save fails',
  args: {
    ...Fill.args,
    actions: {
      ...actions,
      createEntry: later({
        ok: false,
        error: 'unknown'
      })
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Tap Save to see "Needs a connection."; the text stays.'
      }
    }
  }
}`,...Ve.parameters?.docs?.source}}},He.parameters={...He.parameters,docs:{...He.parameters?.docs,source:{originalSource:`{
  name: 'Edit an Entry inline',
  args: {
    initialEditId: 't2'
  }
}`,...He.parameters?.docs?.source}}},Ue.parameters={...Ue.parameters,docs:{...Ue.parameters?.docs,source:{originalSource:`{
  name: 'Change a Tag',
  args: {
    initialPickerId: 't3'
  }
}`,...Ue.parameters?.docs?.source}}},We.parameters={...We.parameters,docs:{...We.parameters?.docs,source:{originalSource:`{
  args: {
    load: 'loading',
    refreshedAt: null
  }
}`,...We.parameters?.docs?.source}}},Ge.parameters={...Ge.parameters,docs:{...Ge.parameters?.docs,source:{originalSource:`{
  name: 'Earlier day: offline',
  args: {
    date: '2026-10-21',
    entries: [],
    load: 'offline-earlier-week',
    connection: 'offline'
  }
}`,...Ge.parameters?.docs?.source}}},Ke.parameters={...Ke.parameters,docs:{...Ke.parameters?.docs,source:{originalSource:`{
  name: 'Earlier day: signed out',
  args: {
    date: '2026-10-21',
    entries: [],
    load: 'session-lost-earlier-week',
    connection: 'signed-out'
  }
}`,...Ke.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Long list (scrolled to the bottom)',
  args: {
    entries: long,
    now: at('2026-11-10T23:55:00Z')
  },
  parameters: {
    docs: {
      description: {
        story: 'Scrolled to the end, the last row sits fully above the + (issue #70).'
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const body = canvasElement.querySelector('.phone-body') as HTMLElement;
    body.scrollTop = body.scrollHeight;
    await new Promise(r => setTimeout(r, 300));
    const rows = body.querySelectorAll('.entry');
    const last = rows[rows.length - 1].getBoundingClientRect();
    // The + hides on scroll down, so measure where it sits when shown: its top edge is size + margin above the dock.
    const dock = (canvasElement.querySelector('.fab-dock') as HTMLElement).getBoundingClientRect();
    const fab = canvasElement.querySelector('.fab') as HTMLElement;
    const shownTop = dock.top - fab.offsetHeight - parseFloat(getComputedStyle(fab).bottom);
    await expect(last.bottom).toBeLessThanOrEqual(shownTop);
  }
}`,...X.parameters?.docs?.source}}},Je.parameters={...Je.parameters,docs:{...Je.parameters?.docs,source:{originalSource:`{
  args: {
    connection: 'offline'
  }
}`,...Je.parameters?.docs?.source}}},Ye.parameters={...Ye.parameters,docs:{...Ye.parameters?.docs,source:{originalSource:`{
  args: {
    connection: 'signed-out'
  }
}`,...Ye.parameters?.docs?.source}}},Xe.parameters={...Xe.parameters,docs:{...Xe.parameters?.docs,source:{originalSource:`{
  name: 'With Activities: shown on each Entry',
  args: withActivities
}`,...Xe.parameters?.docs?.source}}},Ze.parameters={...Ze.parameters,docs:{...Ze.parameters?.docs,source:{originalSource:`{
  name: 'With Activities: Log now chips',
  args: {
    ...withActivities,
    initialSheet: {
      kind: 'now'
    }
  }
}`,...Ze.parameters?.docs?.source}}},et.parameters={...et.parameters,docs:{...et.parameters?.docs,source:{originalSource:`{
  name: 'With Activities: edit refused, name too long',
  args: {
    ...withActivities,
    initialEditId: 't2',
    actions: setActivityFails('activity_name_too_long')
  },
  play: saveWithNewActivity
}`,...et.parameters?.docs?.source}}},tt.parameters={...tt.parameters,docs:{...tt.parameters?.docs,source:{originalSource:`{
  name: 'With Activities: edit refused, name blank',
  args: {
    ...withActivities,
    initialEditId: 't2',
    actions: setActivityFails('activity_name_blank')
  },
  play: saveWithNewActivity
}`,...tt.parameters?.docs?.source}}},nt.parameters={...nt.parameters,docs:{...nt.parameters?.docs,source:{originalSource:`{
  name: 'With Activities: edit an Entry with two Activities',
  args: {
    ...withActivities,
    initialEditId: 't2'
  }
}`,...nt.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'With Activities: edit an Entry at 3 (no + Add)',
  args: {
    ...withActivities,
    entries: threeActivities,
    initialEditId: 't2'
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'With Activities: adding one',
  args: {
    ...withActivities,
    initialEditId: 't1'
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    await new Promise(r => setTimeout(r, 100));
    [...canvasElement.querySelectorAll<HTMLButtonElement>('.activity-picker button')].find(b => b.textContent === '+ Add')?.click();
    await new Promise(r => setTimeout(r, 100));
  }
}`,...$.parameters?.docs?.source}}}})))()}export{at as n,Ae as t};