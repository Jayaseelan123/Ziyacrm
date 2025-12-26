# Notification Management System

## Overview
This notification management system provides automated and manual notification capabilities for the CRM. It automatically detects overdue invoices and sends notifications, and also allows users to schedule custom notifications.

## Features Implemented

### 1. Automated Notifications
- **Overdue Invoice Detection**: Automatically detects when invoices become overdue and creates notifications
- **Due Soon Alerts**: Sends notifications when invoices are due within 3 days
- **Payment Received**: Tracks payment receipts (mock implementation)

### 2. Manual Notification Scheduling
- **Custom Notifications**: Users can create custom notifications with titles and messages
- **Scheduling**: Notifications can be scheduled for future delivery
- **Entity Association**: Notifications can be linked to invoices, leads, or deals

### 3. Notification Management
- **View Notifications**: Centralized page to view all notifications
- **Filtering**: Filter by read/unread status
- **Mark as Read**: Individual or bulk marking of notifications as read
- **Delete Notifications**: Remove notifications when no longer needed

### 4. UI Components
- **Notification Badge**: Shows unread count in the header
- **Notifications Page**: Full management interface
- **Schedule Modal**: Interface for creating scheduled notifications

## Technical Implementation

### Context Providers
- **NotificationsProvider**: Manages notification state and business logic
- **Integration with InvoicesProvider**: Automatically checks invoice statuses

### Data Structure
- **Notification Type**: Supports different notification types (overdue, due soon, payment received, general)
- **Entity Linking**: Notifications can be linked to related entities
- **Scheduling**: Supports scheduled delivery of notifications

### Automatic Checking
- **Periodic Scanning**: Checks for overdue invoices every 5 minutes
- **Duplicate Prevention**: Prevents duplicate notifications for the same invoice

## Files Created
1. `contexts/NotificationsContext.tsx` - Notification state management
2. `features/notifications/NotificationsPage.tsx` - Main notification interface
3. `features/notifications/ScheduleNotificationModal.tsx` - Scheduling interface
4. `types.ts` - Notification type definitions (updated)
5. `constants.tsx` - Navigation links (updated)
6. `components/layout/Header.tsx` - Notification badge (updated)
7. `App.tsx` - Context provider and routing (updated)

## Future Enhancements
1. **Notification Delivery**: Implement actual email/SMS delivery mechanisms
2. **Advanced Scheduling**: Recurring notifications, complex scheduling rules
3. **Notification Templates**: Predefined templates for common notification types
4. **User Preferences**: Allow users to configure notification preferences
5. **Push Notifications**: Browser push notifications for real-time alerts
6. **Notification History**: Detailed audit trail of all notifications