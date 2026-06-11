import { PrismaClient, FriendshipStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database…');

  const password = await bcrypt.hash('password123', 12);

  const users = await Promise.all([
    prisma.user.upsert({ where: { email: 'sarah@nexussocial.app' }, update: {}, create: { email: 'sarah@nexussocial.app', username: 'sarah_connect', displayName: 'Sarah Mitchell', passwordHash: password, bio: 'Coffee lover ☕ | Dog mom 🐾 | Always planning the next adventure', location: 'San Francisco, CA' } }),
    prisma.user.upsert({ where: { email: 'marcus@nexussocial.app' }, update: {}, create: { email: 'marcus@nexussocial.app', username: 'marcus_builds', displayName: 'Marcus Johnson', passwordHash: password, bio: 'Community organizer. Startup enthusiast. Dad of two.', location: 'Austin, TX' } }),
    prisma.user.upsert({ where: { email: 'james@nexussocial.app' }, update: {}, create: { email: 'james@nexussocial.app', username: 'james_creates', displayName: 'James Rivera', passwordHash: password, bio: 'Design student | Photographer | Gaming at night 🎮', location: 'New York, NY' } }),
    prisma.user.upsert({ where: { email: 'diane@nexussocial.app' }, update: {}, create: { email: 'diane@nexussocial.app', username: 'diane_reads', displayName: 'Diane Thompson', passwordHash: password, bio: 'Retired teacher. Book club president. Proud grandma.', location: 'Chicago, IL' } }),
  ]);

  const [sarah, marcus, james, diane] = users;
  console.log(`Created ${users.length} users`);

  // Friendships
  const friendships = [
    { requesterId: sarah.id, addresseeId: marcus.id },
    { requesterId: sarah.id, addresseeId: james.id },
    { requesterId: marcus.id, addresseeId: james.id },
    { requesterId: diane.id, addresseeId: sarah.id },
  ];

  for (const f of friendships) {
    await prisma.friendship.upsert({
      where: { requesterId_addresseeId: f },
      update: {},
      create: { ...f, status: FriendshipStatus.ACCEPTED },
    });
  }
  console.log('Created friendships');

  // Posts
  const posts = await Promise.all([
    prisma.post.create({ data: { authorId: sarah.id, content: "Just got back from hiking the Marin Headlands — stunning views of the Golden Gate. Anyone else love escaping the city on weekends? 🌉🌿", audience: 'FRIENDS' } }),
    prisma.post.create({ data: { authorId: marcus.id, content: "Big news: our community hackathon last weekend had 200+ attendees and raised $5k for local schools. Proof that tech can give back 💪🏿 #CommunityFirst", audience: 'PUBLIC' } }),
    prisma.post.create({ data: { authorId: james.id, content: "Finally finished my senior portfolio website. Three months of late nights paid off. Link in bio if you want to see the work 🎨", audience: 'PUBLIC' } }),
    prisma.post.create({ data: { authorId: diane.id, content: "Finished 'Tomorrow and Tomorrow and Tomorrow' last night. Book club picks a winner again. If you haven't read it yet — clear your weekend.", audience: 'FRIENDS' } }),
    prisma.post.create({ data: { authorId: sarah.id, content: "PSA: The farmer's market on Saturday mornings is *chef's kiss*. Fresh peaches, sourdough, and the best lavender honey. See you there! 🍑", audience: 'FRIENDS' } }),
  ]);
  console.log(`Created ${posts.length} posts`);

  // Reactions
  await Promise.all([
    prisma.reaction.create({ data: { postId: posts[0].id, userId: marcus.id, type: 'LIKE' } }),
    prisma.reaction.create({ data: { postId: posts[0].id, userId: james.id, type: 'LIKE' } }),
    prisma.reaction.create({ data: { postId: posts[1].id, userId: sarah.id, type: 'LIKE' } }),
    prisma.reaction.create({ data: { postId: posts[1].id, userId: james.id, type: 'LIKE' } }),
    prisma.reaction.create({ data: { postId: posts[2].id, userId: marcus.id, type: 'LIKE' } }),
    prisma.reaction.create({ data: { postId: posts[3].id, userId: sarah.id, type: 'LIKE' } }),
  ]);
  console.log('Created reactions');

  // Comments
  await Promise.all([
    prisma.comment.create({ data: { postId: posts[0].id, authorId: marcus.id, content: "Those views are unreal! Which trail did you take?" } }),
    prisma.comment.create({ data: { postId: posts[0].id, authorId: james.id, content: "Adding this to my must-do list before summer ends 🙌" } }),
    prisma.comment.create({ data: { postId: posts[1].id, authorId: sarah.id, content: "You crushed it Marcus! Can't wait for the next one." } }),
    prisma.comment.create({ data: { postId: posts[2].id, authorId: sarah.id, content: "James this is beautiful work! The case studies section especially." } }),
  ]);
  console.log('Created comments');

  // Conversation + messages
  const conv = await prisma.conversation.create({
    data: {
      participants: {
        create: [{ userId: sarah.id }, { userId: marcus.id }],
      },
    },
  });

  await prisma.message.createMany({
    data: [
      { conversationId: conv.id, senderId: sarah.id, content: "Hey Marcus! Great work on the hackathon 🙌" },
      { conversationId: conv.id, senderId: marcus.id, content: "Thanks Sarah! We had an amazing team. Are you coming to the next one?" },
      { conversationId: conv.id, senderId: sarah.id, content: "Definitely! I was thinking of mentoring a team. Is there a sign-up?" },
      { conversationId: conv.id, senderId: marcus.id, content: "Yes! I'll send you the link. Would love to have you involved 😊" },
    ],
  });
  console.log('Created conversations and messages');

  // Notifications
  await prisma.notification.createMany({
    data: [
      { userId: sarah.id, actorId: marcus.id, type: 'POST_REACTION', entityId: posts[0].id, entityType: 'Post', message: 'Marcus Johnson liked your post' },
      { userId: sarah.id, actorId: james.id, type: 'POST_REACTION', entityId: posts[0].id, entityType: 'Post', message: 'James Rivera liked your post' },
      { userId: marcus.id, actorId: sarah.id, type: 'POST_REACTION', entityId: posts[1].id, entityType: 'Post', message: 'Sarah Mitchell liked your post' },
      { userId: marcus.id, actorId: sarah.id, type: 'POST_COMMENT', entityId: posts[1].id, entityType: 'Post', message: 'Sarah Mitchell commented on your post' },
    ],
  });
  console.log('Created notifications');

  console.log('\n✅ Seed complete!');
  console.log('Demo accounts (password: password123):');
  users.forEach(u => console.log(`  ${u.email} — @${u.username}`));
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
