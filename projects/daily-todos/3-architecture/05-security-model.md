# Security Model

## Daily Todos MVP — Security Considerations

**Date**: 2026-06-09  
**Phase**: 4 - Architecture Design  
**Threat Level**: Low (single-user, no sensitive data)

---

## MVP Security Posture

For the **Daily Todos MVP**, security concerns are minimal:

- ✅ Single-user application (no multi-user access)
- ✅ Tasks are not sensitive (just todo items)
- ✅ No authentication needed (MVP)
- ✅ No backend servers (no server-side vulnerabilities)
- ✅ No database connections (localStorage only)
- ✅ No external API calls (MVP)

**Result**: Lightweight, secure MVP with minimal attack surface

---

## MVP Security Model

### Data Storage

**localStorage Security**:

- ✅ Scoped to origin (domain/protocol/port)
- ✅ Isolated per browser tab/window
- ✅ Not accessible by other domains (SOP enforced)
- ✅ Only accessible by same user in same browser
- ✅ Survives page refresh (no session timeout)
- ✅ No HTTPS required for MVP (but recommended)

**Example Isolation**:

```
https://dailytodos.example.com (can access)
http://dailytodos.example.com (cannot access — different protocol)
https://otherdomain.com (cannot access — different domain)
```

---

### Input Validation

**MVP Validation Rules**:

```typescript
// Task text validation
- Required: true (non-empty)
- Max length: 200 characters
- Allowed characters: All printable Unicode (no restrictions)
- Sanitization: React auto-escapes HTML (XSS protection)

// Task ID validation
- Unique per task
- Generated server-side (timestamp or UUID)
- Cannot be user-supplied
- Immutable after creation
```

### XSS Protection

**React Auto-Escaping**:

```tsx
// Safe: React escapes HTML by default
<span>{task.text}</span>
// If task.text = "<script>alert('xss')</script>"
// Renders as: &lt;script&gt;alert(&#x27;xss&#x27;)&lt;/script&gt;

// Unsafe (avoid):
<span dangerouslySetInnerHTML={{ __html: task.text }} />
// This COULD allow XSS — don't use unless sanitized
```

✅ **Recommended**: Always use React default rendering (no dangerouslySetInnerHTML)

---

### CSRF Protection

**For MVP**: Not needed (no state-changing API calls)

**For Phase 2+ Backend**:

- Use CSRF tokens
- Check Origin/Referer headers
- Use SameSite cookie attribute

---

## HTTP Security Headers (Phase 2+)

When deploying to production:

```
Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

---

## Data Privacy (MVP)

**User Data**:

- Tasks stored locally in user's browser
- No data sent to servers (MVP)
- User has complete control
- User can export/delete anytime
- No analytics or tracking (MVP)

**No GDPR/Privacy Concerns**:

- No personal information collected
- No data sharing with third parties
- No cloud storage of user data
- User can delete all data by clearing browser cache

---

## Authentication & Authorization (Phase 2+)

### When to Add Authentication

**Phase 2 Requirements**:

- Cloud sync across devices
- Team/shared task lists
- Multi-user features
- Backup storage

### Authentication Strategy

```
1. Sign-up with email & password
2. Password hashing (bcrypt, Argon2)
3. JWT tokens (access + refresh)
4. OAuth options (Google, GitHub, Apple)
```

### Authorization Model

```
Rules:
- Users can only access their own tasks
- No cross-user access (database constraints)
- Team features (Phase 3+) require role-based access
```

---

## Secure Communication (Phase 2+)

**For Backend API**:

- ✅ HTTPS only (TLS 1.2+)
- ✅ Certificate pinning (optional, advanced)
- ✅ API authentication (JWT tokens)
- ✅ Rate limiting (prevent abuse)
- ✅ Input validation on server
- ✅ Output encoding

---

## Database Security (Phase 2+)

### PostgreSQL Hardening

```sql
-- User with limited privileges
CREATE USER dailytodos_app WITH PASSWORD '...';

-- Grant only necessary permissions
GRANT SELECT, INSERT, UPDATE, DELETE ON tasks TO dailytodos_app;
GRANT USAGE ON SCHEMA public TO dailytodos_app;

-- Disable direct login to root database
-- Use app-level user account only

-- Encrypt sensitive columns (if added later)
-- Use: pgcrypto, transparent data encryption

-- Regular backups
-- Encrypted backups in S3 with versioning
```

---

## Compliance (Phase 2+)

### GDPR Compliance

```
User rights:
- Right to access: Export all data as JSON
- Right to deletion: Delete account + all tasks
- Right to portability: Export data in standard format
- Data minimization: Only collect necessary data
```

### Privacy Policy

```
Must include:
- What data is collected
- How data is used
- How long data is retained
- User rights and deletion process
- Contact info for privacy inquiries
```

---

## Threat Model & Mitigations

### Threat 1: Browser localStorage Compromise

**Threat**: Malicious script accesses localStorage  
**Impact**: Medium (tasks visible only, no credentials stored)  
**Mitigation**:

- ✅ Store no sensitive data
- ✅ XSS protection (React auto-escaping)
- ✅ Content Security Policy headers
- ✅ Regular security updates

---

### Threat 2: Man-in-the-Middle (Phase 2+)

**Threat**: Network interception of API calls  
**Impact**: High (credentials exposed)  
**Mitigation**:

- ✅ HTTPS only (TLS 1.2+)
- ✅ Certificate pinning
- ✅ Secure token transmission

---

### Threat 3: SQL Injection (Phase 2+)

**Threat**: Attacker injects malicious SQL  
**Impact**: High (database compromise)  
**Mitigation**:

- ✅ Parameterized queries (prepared statements)
- ✅ ORM validation (TypeORM, Prisma)
- ✅ Server-side input validation
- ✅ Principle of least privilege (database user permissions)

---

### Threat 4: Cross-Site Scripting (XSS)

**Threat**: Attacker injects malicious scripts  
**Impact**: Medium (tasks visible, localStorage accessed)  
**Mitigation**:

- ✅ React auto-escaping (default)
- ✅ Content Security Policy
- ✅ Avoid dangerouslySetInnerHTML
- ✅ Regular security audits

---

### Threat 5: Session Hijacking (Phase 2+)

**Threat**: Attacker steals JWT token  
**Impact**: High (account takeover)  
**Mitigation**:

- ✅ Short-lived access tokens (15-60 min)
- ✅ Refresh token rotation
- ✅ Secure token storage (httpOnly cookies)
- ✅ CSRF protection
- ✅ IP-based rate limiting

---

## Security Checklist

### MVP Phase

- [x] Use React default rendering (no XSS)
- [x] Input validation (length, format)
- [x] No hardcoded secrets
- [x] localStorage scoping (browser handles)
- [x] No sensitive data storage
- [x] Clear privacy stance (no data collection)

### Phase 2+ (Backend)

- [ ] HTTPS only
- [ ] Authentication (JWT or OAuth)
- [ ] Authorization rules
- [ ] Database encryption
- [ ] API rate limiting
- [ ] CORS configuration
- [ ] Security headers
- [ ] Regular security audits
- [ ] GDPR compliance
- [ ] Incident response plan

---

## Security Tools & Monitoring

### For Development

```json
{
  "dependencies": {
    "eslint-plugin-security": "^1.7.1",
    "npm-audit": "latest",
    "snyk": "latest"
  }
}
```

### For Production (Phase 2+)

- Snyk (dependency vulnerability scanning)
- OWASP ZAP (security testing)
- Sentry (error tracking)
- LogRocket (session replay, optional)
- Uptime monitoring (availability)

---

## Incident Response (Phase 2+)

### If Security Breach Occurs

1. **Assess Impact**
   - What data was exposed?
   - How many users affected?
   - Severity level?

2. **Contain**
   - Take affected systems offline
   - Revoke compromised credentials
   - Block attacker access

3. **Notify**
   - Email users within 72 hours (GDPR)
   - Explain breach clearly
   - Offer remediation steps

4. **Investigate**
   - Root cause analysis
   - Forensic logs review
   - Third-party audit if needed

5. **Prevent Recurrence**
   - Patch vulnerabilities
   - Update security practices
   - Increase monitoring

---

## Security Training

**For Team (Phase 2+)**:

- OWASP Top 10 principles
- Secure coding practices
- Common vulnerabilities (SQL injection, XSS)
- Social engineering awareness
- Regular security drills

---

## Next Steps

✅ **Security model defined** for MVP + Phase 2

⏭️ **Phase 5**: MVP Implementation

- Implement React auto-escaping defaults
- Add input validation
- Store no sensitive data
- Test XSS protection

⏭️ **Phase 2+**: Add backend security

- Implement authentication
- Deploy HTTPS
- Add security headers
- Regular audits
